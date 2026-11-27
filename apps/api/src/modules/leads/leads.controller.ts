import { BadRequestException, Body, Controller, Delete, Get, NotFoundException, Param, Patch, Post, UseGuards } from "@nestjs/common";
import { LeadStatus, PrismaClient } from "@prisma/client";
import { z } from "zod";
import { SessionAuthGuard } from "../auth/session-auth.guard";
import { sendMailSafe } from "../mail/mail.service";

const prisma = new PrismaClient();

const createLeadSchema = z.object({
  contactName: z.string().min(2),
  contactEmail: z.string().email(),
  projectType: z.string().min(2),
  industry: z.string().optional(),
  description: z.string().min(10),
  estimatedBudget: z.coerce.number().nonnegative().optional(),
});

const updateStatusSchema = z.object({
  status: z.nativeEnum(LeadStatus),
});

@Controller("leads")
export class LeadsController {
  @UseGuards(SessionAuthGuard)
  @Get()
  async findAll() {
    const leads = await prisma.lead.findMany({
      orderBy: { createdAt: "desc" },
      include: { company: true },
    });
    return { data: leads, meta: { total: leads.length } };
  }

  @Post()
  async create(@Body() body: unknown) {
    const parsed = createLeadSchema.safeParse(body);
    if (!parsed.success) {
      throw new BadRequestException(parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; "));
    }

    const lead = await prisma.lead.create({
      data: {
        contactName: parsed.data.contactName,
        contactEmail: parsed.data.contactEmail,
        projectType: parsed.data.projectType,
        industry: parsed.data.industry || null,
        description: parsed.data.description,
        estimatedBudget: parsed.data.estimatedBudget ?? null,
      },
    });

    await sendMailSafe({
      to: lead.contactEmail,
      subject: `VektorGrid Systems — Project Request Received (${lead.projectType})`,
      html: `
        <h2>Thank you, ${lead.contactName}!</h2>
        <p>We have received your <strong>${lead.projectType}</strong> inquiry and registered it in our CRM.</p>
        <p><strong>Reference ID:</strong> ${lead.id}</p>
        <p>Our engineering lead will review your scope and respond within 1 business day.</p>
      `,
    });

    return { data: lead };
  }

  @UseGuards(SessionAuthGuard)
  @Patch(":id/status")
  async updateStatus(@Param("id") id: string, @Body() body: unknown) {
    const parsed = updateStatusSchema.safeParse(body);
    if (!parsed.success) {
      throw new BadRequestException("Invalid lead status");
    }
    try {
      const updated = await prisma.lead.update({
        where: { id },
        data: { status: parsed.data.status },
      });
      return { data: updated };
    } catch {
      throw new NotFoundException(`Lead ${id} not found`);
    }
  }

  @UseGuards(SessionAuthGuard)
  @Delete(":id")
  async remove(@Param("id") id: string) {
    try {
      await prisma.lead.delete({ where: { id } });
      return { data: { deleted: true, id } };
    } catch {
      throw new NotFoundException(`Lead ${id} not found`);
    }
  }
}
