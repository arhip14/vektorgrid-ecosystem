import { BadRequestException, Body, ConflictException, Controller, Get, NotFoundException, Param, Post, Req, UseGuards } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import { Request } from "express";
import { z } from "zod";
import { SessionAuthGuard } from "../auth/session-auth.guard";

const prisma = new PrismaClient();

const startTimerSchema = z.object({
  taskId: z.string().min(1),
  billable: z.boolean().default(true),
});

@UseGuards(SessionAuthGuard)
@Controller("time-entries")
export class TimeEntriesController {
  @Get()
  async findAll() {
    const entries = await prisma.timeEntry.findMany({
      orderBy: { startedAt: "desc" },
      include: { task: { include: { project: true } }, user: true },
    });
    return { data: entries, meta: { total: entries.length } };
  }

  @Post("start")
  async start(@Body() body: unknown, @Req() req: Request & { user: { id: string } }) {
    const parsed = startTimerSchema.safeParse(body);
    if (!parsed.success) throw new BadRequestException("Task ID is required");

    const active = await prisma.timeEntry.findFirst({
      where: { userId: req.user.id, endedAt: null },
    });
    if (active) throw new ConflictException("You already have an active timer. Stop it first.");

    const entry = await prisma.timeEntry.create({
      data: {
        userId: req.user.id,
        taskId: parsed.data.taskId,
        startedAt: new Date(),
        billable: parsed.data.billable,
      },
      include: { task: true },
    });
    return { data: entry };
  }

  @Post(":id/stop")
  async stop(@Param("id") id: string) {
    const existing = await prisma.timeEntry.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException(`TimeEntry ${id} not found`);
    if (existing.endedAt) return { data: existing };

    const endedAt = new Date();
    const durationMin = Math.max(1, Math.round((endedAt.getTime() - existing.startedAt.getTime()) / 60000));

    const updated = await prisma.timeEntry.update({
      where: { id },
      data: { endedAt, durationMin },
      include: { task: true },
    });
    return { data: updated };
  }
}
