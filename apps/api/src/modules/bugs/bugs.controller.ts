import { BadRequestException, Body, Controller, Delete, Get, NotFoundException, Param, Patch, Post, Req, UseGuards } from "@nestjs/common";
import { BugSeverity, BugStatus, Priority, PrismaClient } from "@prisma/client";
import { Request } from "express";
import { z } from "zod";
import { SessionAuthGuard } from "../auth/session-auth.guard";

const prisma = new PrismaClient();

const createBugSchema = z.object({
  projectId: z.string().min(1),
  module: z.string().min(1),
  summary: z.string().min(1),
  description: z.string().min(1),
  environment: z.string().nullish(),
  buildVersion: z.string().nullish(),
  stepsToReproduce: z.string().min(1),
  actualResult: z.string().min(1),
  expectedResult: z.string().min(1),
  severity: z.nativeEnum(BugSeverity).default(BugSeverity.MAJOR),
  priority: z.nativeEnum(Priority).default(Priority.P1_HIGH),
});

const updateBugStatusSchema = z.object({
  status: z.nativeEnum(BugStatus),
});

@UseGuards(SessionAuthGuard)
@Controller("bugs")
export class BugsController {
  @Get()
  async findAll() {
    const bugs = await prisma.bugReport.findMany({
      orderBy: { createdAt: "desc" },
      include: { project: true, reporter: true },
    });
    return { data: bugs, meta: { total: bugs.length } };
  }

  @Post()
  async create(@Body() body: unknown, @Req() req: Request & { user: { id: string } }) {
    const parsed = createBugSchema.safeParse(body);
    if (!parsed.success) {
      throw new BadRequestException(parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; "));
    }

    const d = parsed.data;
    const bug = await prisma.bugReport.create({
      data: {
        code: `BUG-${Date.now().toString().slice(-5)}`,
        projectId: d.projectId,
        module: d.module,
        summary: d.summary,
        description: d.description,
        environment: d.environment || "Production / Web",
        buildVersion: d.buildVersion || "v1.0.0",
        stepsToReproduce: d.stepsToReproduce,
        actualResult: d.actualResult,
        expectedResult: d.expectedResult,
        severity: d.severity,
        priority: d.priority,
        status: BugStatus.NEW,
        reporterId: req.user.id,
      },
      include: { project: true },
    });
    return { data: bug };
  }

  @Patch(":id/status")
  async updateStatus(@Param("id") id: string, @Body() body: unknown) {
    const parsed = updateBugStatusSchema.safeParse(body);
    if (!parsed.success) throw new BadRequestException("Invalid bug status");
    try {
      const updated = await prisma.bugReport.update({
        where: { id },
        data: { status: parsed.data.status },
      });
      return { data: updated };
    } catch {
      throw new NotFoundException(`Bug ${id} not found`);
    }
  }

  @Delete(":id")
  async remove(@Param("id") id: string) {
    try {
      await prisma.bugReport.delete({ where: { id } });
      return { data: { deleted: true, id } };
    } catch {
      throw new NotFoundException(`Bug ${id} not found`);
    }
  }
}
