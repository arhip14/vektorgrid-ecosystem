import { PrismaClient, UserStatus } from "@prisma/client";
import * as argon2 from "argon2";

const prisma = new PrismaClient();

async function main() {
  if (process.env.NODE_ENV === "production") {
    throw new Error("Demo seed script must NEVER run in production.");
  }

  const demoPassword = await argon2.hash("DemoPass!2026", { type: argon2.argon2id });

  const roles = ["SUPER_ADMIN", "CEO", "PROJECT_MANAGER", "SALES_MANAGER", "DEVELOPER", "QA_ENGINEER", "CLIENT"];
  for (const code of roles) {
    await prisma.role.upsert({
      where: { code },
      update: {},
      create: { code, name: code.replace("_", " "), isSystem: true },
    });
  }

  const adminUser = await prisma.user.upsert({
    where: { email: "admin@vektorgrid.local" },
    update: {},
    create: {
      email: "admin@vektorgrid.local",
      passwordHash: demoPassword,
      firstName: "System",
      lastName: "Administrator",
      status: UserStatus.ACTIVE,
      emailVerifiedAt: new Date(),
    },
  });

  const company = await prisma.company.create({
    data: { name: "NordicGrid Energy GmbH (DEMO)", industry: "EnergyTech", country: "Germany" },
  });

  await prisma.lead.create({
    data: {
      companyId: company.id,
      contactName: "Lukas Weber (DEMO)",
      contactEmail: "l.weber@nordicgrid.example",
      projectType: "SaaS Platform",
      industry: "EnergyTech",
      description: "Telemetry & predictive analytics platform for distributed microgrids.",
      estimatedBudget: 85000,
      isDemo: true,
    },
  });

  console.log("Seed completed for development environment. Admin ID:", adminUser.id);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
