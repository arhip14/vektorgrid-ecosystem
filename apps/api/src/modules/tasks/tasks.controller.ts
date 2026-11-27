import { BadRequestException, Body, Controller, Delete, Get, NotFoundException, Param, Patch, Post, Req, UseGuards } from "@nestjs/common";
import { Priority, PrismaClient, TaskStatus } from "@prisma/client";
import { Request } from "express";
import { z } from "zod";
import { SessionAuthGuard } from "../auth/session-auth.guard";

const prisma = new PrismaClient();

const createTaskSchema = z.object({
  projectId: z.string().min(1),
  title: z.string().min(3),
  priority: z.nativeEnum(Priority).default(Priority.P2_MEDIUM),
});

const updateTaskStatusSchema = z.object({
  status: z.nativeEnum(TaskStatus),
});

@UseGuards(SessionAuthGuard)
@Controller("tasks")
export class TasksController {
  @Get()
  async findAll() {
    const tasks = await prisma.task.findMany({
      orderBy: { createdAt: "desc" },
      include: { project: true, reporter: true },
    });
    return { data: tasks, meta: { total: tasks.length } };
  }

  @Post()
  async create(@Body() body: unknown, @Req() req: Request & { user: { id: string } }) {
    const parsed = createTaskSchema.safeParse(body);
    if (!parsed.success) {
      throw new BadRequestException(parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; "));
    }

    const task = await prisma.task.create({
      data: {
        key: `TSK-${Date.now().toString().slice(-5)}`,
        projectId: parsed.data.projectId,
        title: parsed.data.title,
        priority: parsed.data.priority,
        status: TaskStatus.TODO,
        reporterId: req.user.id,
      },
      include: { project: true },
    });
    return { data: task };
  }

  @Patch(":id/status")
  async updateStatus(@Param("id") id: string, @Body() body: unknown) {
    const parsed = updateTaskStatusSchema.safeParse(body);
    if (!parsed.success) throw new BadRequestException("Invalid task status");
    try {
      const updated = await prisma.task.update({
        where: { id },
        data: { status: parsed.data.status },
      });
      return { data: updated };
    } catch {
      throw new NotFoundException(`Task ${id} not found`);
    }
  }

  @Delete(":id")
  async remove(@Param("id") id: string) {
    try {
      await prisma.task.delete({ where: { id } });
      return { data: { deleted: true, id } };
    } catch {
      throw new NotFoundException(`Task ${id} not found`);
    }
  }
}
