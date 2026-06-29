import { NextRequest } from "next/server";
import { requireRole } from "@/lib/rbac";
import { prisma } from "@/lib/prisma";
import { successResponse } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const auth = await requireRole(["superadmin", "ketua", "sekretaris"])(req);
  if (auth instanceof Response) return auth;

  const url = new URL(req.url);
  const page = parseInt(url.searchParams.get("page") || "1");
  const limit = parseInt(url.searchParams.get("limit") || "20");

  const [items, total] = await Promise.all([
    prisma.activityLog.findMany({
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: "desc" },
      include: { actor: { select: { id: true, name: true } } },
    }),
    prisma.activityLog.count(),
  ]);

  return successResponse({ items, total, page, totalPages: Math.ceil(total / limit) });
}
