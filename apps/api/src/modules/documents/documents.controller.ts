import { BadRequestException, Body, Controller, Delete, Get, NotFoundException, Param, Post, UseGuards } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import { z } from "zod";
import { SessionAuthGuard } from "../auth/session-auth.guard";

const prisma = new PrismaClient();

const createDocSchema = z.object({
  title: z.string().min(1),
  projectId: z.string().nullish(),
  mimeType: z.string().nullish(),
  sizeBytes: z.coerce.number().int().positive().optional(),
  isClientVisible: z.boolean().optional(),
});

@UseGuards(SessionAuthGuard)
@Controller("documents")
export class DocumentsController {
  @Get()
  async findAll() {
    const docs = await prisma.document.findMany({
      orderBy: { createdAt: "desc" },
      include: { project: true },
    });
    return { data: docs, meta: { total: docs.length } };
  }

  @Post()
  async create(@Body() body: unknown) {
    const parsed = createDocSchema.safeParse(body);
    if (!parsed.success) {
      throw new BadRequestException(parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; "));
    }
    const d = parsed.data;
    const doc = await prisma.document.create({
      data: {
        title: d.title,
        projectId: d.projectId || null,
        objectKey: `vault/${Date.now()}-${d.title.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "doc"}`,
        mimeType: d.mimeType || "application/pdf",
        sizeBytes: d.sizeBytes ?? 102400,
        isClientVisible: d.isClientVisible ?? true,
      },
      include: { project: true },
    });
    return { data: doc };
  }

  @Delete(":id")
  async remove(@Param("id") id: string) {
    try {
      await prisma.document.delete({ where: { id } });
      return { data: { deleted: true, id } };
    } catch {
      throw new NotFoundException(`Document ${id} not found`);
    }
  }
}
