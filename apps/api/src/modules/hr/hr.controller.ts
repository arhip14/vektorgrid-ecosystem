import { BadRequestException, Body, Controller, Delete, Get, NotFoundException, Param, Post, UseGuards } from "@nestjs/common";
import { Prisma, PrismaClient } from "@prisma/client";
import { z } from "zod";
import { SessionAuthGuard } from "../auth/session-auth.guard";

const prisma = new PrismaClient();

const createEmployeeSchema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  email: z.string().email(),
  departmentName: z.string().min(2),
  position: z.string().min(2),
  grade: z.string().default("Senior"),
  hourlyCost: z.coerce.number().positive(),
});

const createVacancySchema = z.object({
  title: z.string().min(3),
  department: z.string().min(2),
  location: z.string().default("Remote / Kyiv"),
  salaryRange: z.string().optional(),
});

@UseGuards(SessionAuthGuard)
@Controller("hr")
export class HrController {
  @Get("employees")
  async getEmployees() {
    const employees = await prisma.employee.findMany({
      orderBy: { hiredAt: "desc" },
      include: { user: true, department: true },
    });
    return { data: employees, meta: { total: employees.length } };
  }

  @Post("employees")
  async createEmployee(@Body() body: unknown) {
    const parsed = createEmployeeSchema.safeParse(body);
    if (!parsed.success) throw new BadRequestException("Invalid employee data");
    const d = parsed.data;

    const deptCode = d.departmentName.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6) || "ENG";
    const department = await prisma.department.upsert({
      where: { code: deptCode },
      update: {},
      create: { name: d.departmentName, code: deptCode },
    });

    const user = await prisma.user.upsert({
      where: { email: d.email },
      update: { firstName: d.firstName, lastName: d.lastName },
      create: { email: d.email, firstName: d.firstName, lastName: d.lastName },
    });

    const employee = await prisma.employee.upsert({
      where: { userId: user.id },
      update: { departmentId: department.id, position: d.position, grade: d.grade, hourlyCost: new Prisma.Decimal(d.hourlyCost) },
      create: {
        userId: user.id,
        departmentId: department.id,
        position: d.position,
        grade: d.grade,
        hourlyCost: new Prisma.Decimal(d.hourlyCost),
        hiredAt: new Date(),
      },
      include: { user: true, department: true },
    });
    return { data: employee };
  }

  @Get("vacancies")
  async getVacancies() {
    const vacancies = await prisma.vacancy.findMany({ orderBy: { createdAt: "desc" } });
    return { data: vacancies, meta: { total: vacancies.length } };
  }

  @Post("vacancies")
  async createVacancy(@Body() body: unknown) {
    const parsed = createVacancySchema.safeParse(body);
    if (!parsed.success) throw new BadRequestException("Invalid vacancy data");
    const d = parsed.data;
    const vacancy = await prisma.vacancy.create({
      data: {
        title: d.title,
        department: d.department,
        location: d.location,
        salaryRange: d.salaryRange || null,
      },
    });
    return { data: vacancy };
  }

  @Delete("vacancies/:id")
  async deleteVacancy(@Param("id") id: string) {
    try {
      await prisma.vacancy.delete({ where: { id } });
      return { data: { deleted: true, id } };
    } catch {
      throw new NotFoundException(`Vacancy ${id} not found`);
    }
  }
}
