import { BadRequestException, Body, Controller, Get, NotFoundException, Param, Patch, Post, UseGuards } from "@nestjs/common";
import { InvoiceStatus, Prisma, PrismaClient } from "@prisma/client";
import { z } from "zod";
import { SessionAuthGuard } from "../auth/session-auth.guard";
import { sendMailSafe } from "../mail/mail.service";

const prisma = new PrismaClient();

const createInvoiceSchema = z.object({
  projectId: z.string().min(1),
  subtotal: z.coerce.number().positive(),
  taxRate: z.coerce.number().min(0).max(100).default(20),
  discount: z.coerce.number().min(0).default(0),
});

const updateInvoiceStatusSchema = z.object({
  status: z.nativeEnum(InvoiceStatus),
});

@UseGuards(SessionAuthGuard)
@Controller("invoices")
export class InvoicesController {
  @Get()
  async findAll() {
    const invoices = await prisma.invoice.findMany({
      orderBy: { createdAt: "desc" },
      include: { project: true, client: { include: { company: true } } },
    });
    return { data: invoices, meta: { total: invoices.length } };
  }

  @Post()
  async create(@Body() body: unknown) {
    const parsed = createInvoiceSchema.safeParse(body);
    if (!parsed.success) {
      throw new BadRequestException(parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; "));
    }

    const project = await prisma.project.findUnique({
      where: { id: parsed.data.projectId },
      include: { client: { include: { user: true } } },
    });
    if (!project) throw new NotFoundException(`Project ${parsed.data.projectId} not found`);

    const subtotal = new Prisma.Decimal(parsed.data.subtotal);
    const discount = new Prisma.Decimal(parsed.data.discount);
    const taxable = subtotal.minus(discount);
    const taxAmount = taxable.mul(parsed.data.taxRate).div(100);
    const totalAmount = taxable.plus(taxAmount);

    const invoice = await prisma.invoice.create({
      data: {
        invoiceNo: `INV-${Date.now().toString().slice(-6)}`,
        clientId: project.clientId,
        projectId: project.id,
        currency: project.currency,
        subtotal,
        discount,
        taxAmount,
        totalAmount,
        status: InvoiceStatus.ISSUED,
        dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
      },
      include: { project: true, client: { include: { company: true } } },
    });

    if (project.client?.user?.email) {
      await sendMailSafe({
        to: project.client.user.email,
        subject: `Invoice ${invoice.invoiceNo} Issued — ${project.name}`,
        html: `
          <h2>Invoice ${invoice.invoiceNo}</h2>
          <p><strong>Project:</strong> ${project.name} (${project.code})</p>
          <p><strong>Subtotal:</strong> ${invoice.currency} ${invoice.subtotal}</p>
          <p><strong>Tax (20%):</strong> ${invoice.currency} ${invoice.taxAmount}</p>
          <p><strong>Total Due:</strong> <strong>${invoice.currency} ${invoice.totalAmount}</strong></p>
          <p><strong>Due Date:</strong> ${invoice.dueDate.toDateString()}</p>
        `,
      });
    }

    return { data: invoice };
  }

  @Patch(":id/status")
  async updateStatus(@Param("id") id: string, @Body() body: unknown) {
    const parsed = updateInvoiceStatusSchema.safeParse(body);
    if (!parsed.success) throw new BadRequestException("Invalid invoice status");

    const existing = await prisma.invoice.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException(`Invoice ${id} not found`);

    const updated = await prisma.invoice.update({
      where: { id },
      data: {
        status: parsed.data.status,
        paidAmount: parsed.data.status === InvoiceStatus.PAID ? existing.totalAmount : existing.paidAmount,
      },
    });
    return { data: updated };
  }
}
