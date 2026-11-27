import { BadRequestException, Body, Controller, Get, Post, Req, UseGuards } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import { Request } from "express";
import { z } from "zod";
import { SessionAuthGuard } from "../auth/session-auth.guard";

const prisma = new PrismaClient();

const createMsgSchema = z.object({
  channel: z.string().default("general"),
  body: z.string().min(1),
});

@UseGuards(SessionAuthGuard)
@Controller("messages")
export class MessagesController {
  @Get()
  async findAll() {
    const messages = await prisma.message.findMany({ orderBy: { createdAt: "desc" }, take: 50 });
    return { data: messages.reverse(), meta: { total: messages.length } };
  }

  @Post()
  async create(@Body() body: unknown, @Req() req: Request & { user: { firstName: string; lastName: string; email: string } }) {
    const parsed = createMsgSchema.safeParse(body);
    if (!parsed.success) throw new BadRequestException("Message body required");
    const msg = await prisma.message.create({
      data: {
        channel: parsed.data.channel,
        body: parsed.data.body,
        senderName: `${req.user.firstName} ${req.user.lastName}`,
        senderEmail: req.user.email,
      },
    });
    return { data: msg };
  }
}
