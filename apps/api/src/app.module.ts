import { Module } from "@nestjs/common";
import { HealthController } from "./modules/health/health.controller";
import { LeadsController } from "./modules/leads/leads.controller";
import { AuthController } from "./modules/auth/auth.controller";
import { ProjectsController } from "./modules/projects/projects.controller";
import { InvoicesController } from "./modules/invoices/invoices.controller";
import { TasksController } from "./modules/tasks/tasks.controller";
import { BugsController } from "./modules/bugs/bugs.controller";
import { AnalyticsController } from "./modules/analytics/analytics.controller";
import { HrController } from "./modules/hr/hr.controller";
import { TimeEntriesController } from "./modules/time-entries/time-entries.controller";
import { DocumentsController } from "./modules/documents/documents.controller";
import { KnowledgeController } from "./modules/knowledge/knowledge.controller";
import { MessagesController } from "./modules/messages/messages.controller";
import { SearchController } from "./modules/search/search.controller";
import { PublicController } from "./modules/public/public.controller";

@Module({
  controllers: [
    HealthController,
    LeadsController,
    AuthController,
    ProjectsController,
    InvoicesController,
    TasksController,
    BugsController,
    AnalyticsController,
    HrController,
    TimeEntriesController,
    DocumentsController,
    KnowledgeController,
    MessagesController,
    SearchController,
    PublicController,
  ],
})
export class AppModule {}
