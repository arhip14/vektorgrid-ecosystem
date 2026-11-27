import { Controller, Get, Query, UseGuards } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import { SessionAuthGuard } from "../auth/session-auth.guard";

const prisma = new PrismaClient();

@UseGuards(SessionAuthGuard)
@Controller("search")
export class SearchController {
  @Get()
  async search(@Query("q") q = "") {
    const term = q.trim();
    if (!term) return { data: { leads: [], projects: [], tasks: [], bugs: [], articles: [], documents: [] } };

    const [leads, projects, tasks, bugs, articles, documents] = await Promise.all([
      prisma.lead.findMany({ where: { OR: [{ contactName: { contains: term, mode: "insensitive" } }, { projectType: { contains: term, mode: "insensitive" } }] }, take: 5 }),
      prisma.project.findMany({ where: { OR: [{ name: { contains: term, mode: "insensitive" } }, { code: { contains: term, mode: "insensitive" } }] }, take: 5 }),
      prisma.task.findMany({ where: { OR: [{ title: { contains: term, mode: "insensitive" } }, { key: { contains: term, mode: "insensitive" } }] }, take: 5 }),
      prisma.bugReport.findMany({ where: { OR: [{ summary: { contains: term, mode: "insensitive" } }, { code: { contains: term, mode: "insensitive" } }] }, take: 5 }),
      prisma.knowledgeArticle.findMany({ where: { OR: [{ title: { contains: term, mode: "insensitive" } }, { content: { contains: term, mode: "insensitive" } }] }, take: 5 }),
      prisma.document.findMany({ where: { title: { contains: term, mode: "insensitive" } }, take: 5 }),
    ]);

    return { data: { leads, projects, tasks, bugs, articles, documents } };
  }
}
