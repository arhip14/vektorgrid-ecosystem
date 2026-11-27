import { BadRequestException, Body, Controller, Get, NotFoundException, Param, Patch, Post, UseGuards } from "@nestjs/common";
import { LeadStatus, PrismaClient, ProjectStatus } from "@prisma/client";
import { z } from "zod";
import { SessionAuthGuard } from "../auth/session-auth.guard";

const prisma = new PrismaClient();

const updateProjectStatusSchema = z.object({
  status: z.nativeEnum(ProjectStatus),
});

@UseGuards(SessionAuthGuard)
@Controller("projects")
export class ProjectsController {
  @Get()
  async findAll() {
    const projects = await prisma.project.findMany({
      orderBy: { createdAt: "desc" },
      include: { client: { include: { company: true, user: true } } },
    });
    return { data: projects, meta: { total: projects.length } };
  }

  @Post("from-lead/:leadId")
  async createFromLead(@Param("leadId") leadId: string) {
    const lead = await prisma.lead.findUnique({ where: { id: leadId } });
    if (!lead) throw new NotFoundException(`Lead ${leadId} not found`);

    const companyId =
      lead.companyId ??
      (
        await prisma.company.create({
          data: { name: `${lead.contactName} Co.`, industry: lead.industry },
        })
      ).id;

    const [firstName, ...rest] = lead.contactName.trim().split(/\s+/);
    const user = await prisma.user.upsert({
      where: { email: lead.contactEmail },
      update: {},
      create: {
        email: lead.contactEmail,
        firstName: firstName || "Client",
        lastName: rest.join(" ") || "Contact",
      },
    });

    const client = await prisma.client.upsert({
      where: { userId: user.id },
      update: {},
      create: { userId: user.id, companyId },
    });

    const code = `VG-${Date.now().toString().slice(-6)}`;
    const project = await prisma.project.create({
      data: {
        code,
        name: `${lead.projectType} — ${lead.contactName}`,
        clientId: client.id,
        budget: lead.estimatedBudget ?? 10000,
        status: ProjectStatus.PLANNING,
        isDemo: lead.isDemo,
      },
      include: { client: { include: { company: true, user: true } } },
    });

    await prisma.lead.update({
      where: { id: lead.id },
      data: { status: LeadStatus.PROJECT_CREATED, companyId },
    });

    return { data: project };
  }

  @Patch(":id/status")
  async updateStatus(@Param("id") id: string, @Body() body: unknown) {
    const parsed = updateProjectStatusSchema.safeParse(body);
    if (!parsed.success) throw new BadRequestException("Invalid project status");
    try {
      const updated = await prisma.project.update({
        where: { id },
        data: { status: parsed.data.status },
      });
      return { data: updated };
    } catch {
      throw new NotFoundException(`Project ${id} not found`);
    }
  }
}
