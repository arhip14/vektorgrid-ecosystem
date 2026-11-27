import { Controller, Get, UseGuards } from "@nestjs/common";
import { BugSeverity, BugStatus, InvoiceStatus, LeadStatus, PrismaClient, ProjectStatus, TaskStatus } from "@prisma/client";
import { SessionAuthGuard } from "../auth/session-auth.guard";

const prisma = new PrismaClient();

@UseGuards(SessionAuthGuard)
@Controller("analytics")
export class AnalyticsController {
  @Get("summary")
  async getSummary() {
    const [leadsTotal, leadsConverted, activeProjects, openTasks, openBugs, criticalBugs, paidInvoices, pendingInvoices] =
      await Promise.all([
        prisma.lead.count(),
        prisma.lead.count({ where: { status: LeadStatus.PROJECT_CREATED } }),
        prisma.project.count({ where: { status: { in: [ProjectStatus.PLANNING, ProjectStatus.ACTIVE] } } }),
        prisma.task.count({ where: { status: { notIn: [TaskStatus.DONE, TaskStatus.CANCELLED] } } }),
        prisma.bugReport.count({ where: { status: { notIn: [BugStatus.CLOSED, BugStatus.VERIFIED, BugStatus.REJECTED] } } }),
        prisma.bugReport.count({
          where: {
            severity: { in: [BugSeverity.BLOCKER, BugSeverity.CRITICAL] },
            status: { notIn: [BugStatus.CLOSED, BugStatus.VERIFIED] },
          },
        }),
        prisma.invoice.aggregate({ where: { status: InvoiceStatus.PAID }, _sum: { totalAmount: true } }),
        prisma.invoice.aggregate({
          where: { status: { in: [InvoiceStatus.ISSUED, InvoiceStatus.SENT, InvoiceStatus.OVERDUE] } },
          _sum: { totalAmount: true },
        }),
      ]);

    const conversionRate = leadsTotal > 0 ? Math.round((leadsConverted / leadsTotal) * 100) : 0;

    return {
      data: {
        totalRevenue: paidInvoices._sum.totalAmount?.toString() ?? "0.00",
        outstandingInvoices: pendingInvoices._sum.totalAmount?.toString() ?? "0.00",
        activeProjects,
        leadsTotal,
        conversionRate,
        openTasks,
        openBugs,
        criticalBugs,
      },
    };
  }
}
