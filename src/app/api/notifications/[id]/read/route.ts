import { NextRequest } from "next/server";
import { requireRole } from "@/lib/rbac";
import { prisma } from "@/lib/prisma";
import { successResponse } from "@/lib/auth";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(["superadmin", "ketua", "sekretaris", "bendahara", "pengurus", "anggota"])(req);
  if (auth instanceof Response) return auth;
  const { id } = await params;

  await prisma.notification.update({
    where: { id, userId: auth.payload.userId },
    data: { readAt: new Date() },
  });

  return successResponse({ message: "Notifikasi ditandai sudah dibaca" });
}
