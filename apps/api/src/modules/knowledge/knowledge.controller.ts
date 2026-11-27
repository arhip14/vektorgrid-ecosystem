import { BadRequestException, Body, Controller, Delete, Get, NotFoundException, Param, Patch, Post, Req, UseGuards } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import { Request } from "express";
import { z } from "zod";
import { SessionAuthGuard } from "../auth/session-auth.guard";

const prisma = new PrismaClient();

const createArticleSchema = z.object({
  title: z.string().min(1),
  category: z.string().nullish(),
  content: z.string().min(1),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).optional(),
});

@UseGuards(SessionAuthGuard)
@Controller("knowledge")
export class KnowledgeController {
  @Get()
  async findAll() {
    const articles = await prisma.knowledgeArticle.findMany({ orderBy: { updatedAt: "desc" } });
    return { data: articles, meta: { total: articles.length } };
  }

  @Post()
  async create(@Body() body: unknown, @Req() req: Request & { user: { firstName: string; lastName: string } }) {
    const parsed = createArticleSchema.safeParse(body);
    if (!parsed.success) {
      throw new BadRequestException(parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; "));
    }
    const d = parsed.data;
    const slug = `${d.title.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "article"}-${Date.now().toString().slice(-4)}`;
    const article = await prisma.knowledgeArticle.create({
      data: {
        slug,
        title: d.title,
        category: d.category || "Engineering",
        content: d.content,
        status: d.status || "PUBLISHED",
        author: `${req.user.firstName} ${req.user.lastName}`,
      },
    });
    return { data: article };
  }

  @Patch(":id/status")
  async updateStatus(@Param("id") id: string, @Body() body: { status?: string }) {
    if (!body.status) throw new BadRequestException("Status required");
    const updated = await prisma.knowledgeArticle.update({ where: { id }, data: { status: body.status } });
    return { data: updated };
  }

  @Delete(":id")
  async remove(@Param("id") id: string) {
    try {
      await prisma.knowledgeArticle.delete({ where: { id } });
      return { data: { deleted: true, id } };
    } catch {
      throw new NotFoundException(`Article ${id} not found`);
    }
  }
}
