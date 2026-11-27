import { Controller, Get } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

@Controller("public")
export class PublicController {
  @Get("vacancies")
  async getOpenVacancies() {
    const vacancies = await prisma.vacancy.findMany({
      where: { status: "OPEN" },
      orderBy: { createdAt: "desc" },
    });
    return { data: vacancies, meta: { total: vacancies.length } };
  }

  @Get("articles")
  async getPublishedArticles() {
    const articles = await prisma.knowledgeArticle.findMany({
      where: { status: "PUBLISHED" },
      orderBy: { updatedAt: "desc" },
    });
    return { data: articles, meta: { total: articles.length } };
  }

  @Get("openapi")
  getOpenApiSpec() {
    return {
      openapi: "3.0.3",
      info: {
        title: "VektorGrid Enterprise Ecosystem API",
        version: "1.0.0",
        description: "Modular Monolith REST API covering CRM, Projects, Tasks, QA, Finance, HR, Time Tracking, Documents, CMS, Chat, Analytics, and Global Search.",
      },
      servers: [{ url: "http://localhost:4000/api/v1" }],
      paths: {
        "/health": { get: { summary: "Health check" } },
        "/auth/register": { post: { summary: "Register user (Argon2id + HttpOnly session)" } },
        "/auth/login": { post: { summary: "Login user" } },
        "/auth/me": { get: { summary: "Current authenticated session" } },
        "/auth/logout": { post: { summary: "Revoke session" } },
        "/leads": { get: { summary: "List CRM leads" }, post: { summary: "Create lead + Mailpit email" } },
        "/projects": { get: { summary: "List projects" } },
        "/projects/from-lead/{leadId}": { post: { summary: "Convert lead to project" } },
        "/tasks": { get: { summary: "List tasks" }, post: { summary: "Create task" } },
        "/bugs": { get: { summary: "List bug reports" }, post: { summary: "Create bug report" } },
        "/invoices": { get: { summary: "List invoices" }, post: { summary: "Issue invoice (Decimal + Mailpit email)" } },
        "/time-entries": { get: { summary: "List time entries" } },
        "/time-entries/start": { post: { summary: "Start task timer" } },
        "/hr/employees": { get: { summary: "List employees" }, post: { summary: "Add employee" } },
        "/hr/vacancies": { get: { summary: "List vacancies" }, post: { summary: "Publish vacancy" } },
        "/documents": { get: { summary: "List documents" }, post: { summary: "Register document" } },
        "/knowledge": { get: { summary: "List CMS/Wiki articles" }, post: { summary: "Publish article" } },
        "/messages": { get: { summary: "List team chat messages" }, post: { summary: "Send message" } },
        "/analytics/summary": { get: { summary: "Real-time PostgreSQL KPI aggregation" } },
        "/search": { get: { summary: "Global search across 6 entities" } },
      },
    };
  }
}
