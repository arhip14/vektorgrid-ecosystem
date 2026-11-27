import { BadRequestException, Body, ConflictException, Controller, Get, Post, Req, Res, UnauthorizedException } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import * as argon2 from "argon2";
import { Request, Response } from "express";
import { z } from "zod";

const prisma = new PrismaClient();

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

const registerSchema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
});

function getSessionId(req: Request): string | null {
  const raw = req.headers.cookie || "";
  const match = raw.split(";").map((c) => c.trim()).find((c) => c.startsWith("vg_session="));
  return match ? decodeURIComponent(match.split("=")[1]) : null;
}

@Controller("auth")
export class AuthController {
  @Post("register")
  async register(@Body() body: unknown, @Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      throw new BadRequestException(parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; "));
    }

    const existing = await prisma.user.findUnique({ where: { email: parsed.data.email } });
    if (existing) throw new ConflictException("User with this email already exists");

    const passwordHash = await argon2.hash(parsed.data.password, { type: argon2.argon2id });
    const user = await prisma.user.create({
      data: {
        email: parsed.data.email,
        firstName: parsed.data.firstName,
        lastName: parsed.data.lastName,
        passwordHash,
      },
    });

    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    const session = await prisma.session.create({
      data: {
        userId: user.id,
        ipAddress: req.ip || null,
        userAgent: req.headers["user-agent"] || null,
        expiresAt,
      },
    });

    res.setHeader(
      "Set-Cookie",
      `vg_session=${encodeURIComponent(session.id)}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${7 * 24 * 60 * 60}`
    );

    return {
      data: { id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName },
    };
  }

  @Post("login")
  async login(@Body() body: unknown, @Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) throw new UnauthorizedException("Invalid credentials format");

    const user = await prisma.user.findUnique({ where: { email: parsed.data.email } });
    if (!user || !user.passwordHash) throw new UnauthorizedException("Invalid email or password");

    const valid = await argon2.verify(user.passwordHash, parsed.data.password);
    if (!valid) throw new UnauthorizedException("Invalid email or password");

    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    const session = await prisma.session.create({
      data: {
        userId: user.id,
        ipAddress: req.ip || null,
        userAgent: req.headers["user-agent"] || null,
        expiresAt,
      },
    });

    res.setHeader(
      "Set-Cookie",
      `vg_session=${encodeURIComponent(session.id)}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${7 * 24 * 60 * 60}`
    );

    return {
      data: { id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName },
    };
  }

  @Get("me")
  async me(@Req() req: Request) {
    const sessionId = getSessionId(req);
    if (!sessionId) throw new UnauthorizedException("Not authenticated");

    const session = await prisma.session.findUnique({
      where: { id: sessionId },
      include: { user: true },
    });

    if (!session || session.revokedAt || session.expiresAt < new Date()) {
      throw new UnauthorizedException("Session expired or revoked");
    }

    return {
      data: {
        id: session.user.id,
        email: session.user.email,
        firstName: session.user.firstName,
        lastName: session.user.lastName,
      },
    };
  }

  @Post("logout")
  async logout(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const sessionId = getSessionId(req);
    if (sessionId) {
      await prisma.session.updateMany({
        where: { id: sessionId, revokedAt: null },
        data: { revokedAt: new Date() },
      });
    }
    res.setHeader("Set-Cookie", "vg_session=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0");
    return { data: { loggedOut: true } };
  }
}
