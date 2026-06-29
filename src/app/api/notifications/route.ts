import { NextRequest } from "next/server";
import { requireRole } from "@/lib/rbac";
import { prisma } from "@/lib/prisma";
import { successResponse } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const auth = await requireRole(["superadmin", "ketua", "sekretaris", "bendahara", "pengurus", "anggota"])(req);
  if (auth instanceof Response) return auth;

  const url = new URL(req.url);
  const limit = parseInt(url.searchParams.get("limit") || "20");
  const page = parseInt(url.searchParams.get("page") || "1");

  const [items, total] = await Promise.all([
    prisma.notification.findMany({
      where: { userId: auth.payload.userId },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.notification.count({ where: { userId: auth.payload.userId } }),
  ]);

  const unreadCount = await prisma.notification.count({
    where: { userId: auth.payload.userId, readAt: null },
  });

  return successResponse({ items, total, unreadCount, page, totalPages: Math.ceil(total / limit) });
}
