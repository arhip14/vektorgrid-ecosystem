import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import { Request } from "express";

const prisma = new PrismaClient();

@Injectable()
export class SessionAuthGuard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<Request>();
    const raw = req.headers.cookie || "";
    const match = raw.split(";").map((c) => c.trim()).find((c) => c.startsWith("vg_session="));
    const sessionId = match ? decodeURIComponent(match.split("=")[1]) : null;

    if (!sessionId) throw new UnauthorizedException("Authentication required");

    const session = await prisma.session.findUnique({
      where: { id: sessionId },
      include: { user: true },
    });

    if (!session || session.revokedAt || session.expiresAt < new Date()) {
      throw new UnauthorizedException("Session expired or revoked");
    }

    (req as Request & { user?: unknown }).user = session.user;
    return true;
  }
}
