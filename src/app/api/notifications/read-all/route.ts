import { NextRequest } from "next/server";
import { requireRole } from "@/lib/rbac";
import { prisma } from "@/lib/prisma";
import { successResponse } from "@/lib/auth";

export async function PATCH(req: NextRequest) {
  const auth = await requireRole(["superadmin", "ketua", "sekretaris", "bendahara", "pengurus", "anggota"])(req);
  if (auth instanceof Response) return auth;

  await prisma.notification.updateMany({
    where: { userId: auth.payload.userId, readAt: null },
    data: { readAt: new Date() },
  });

  return successResponse({ message: "Semua notifikasi ditandai sudah dibaca" });
}
