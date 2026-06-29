import { NextRequest } from "next/server";
import { requireRole } from "@/lib/rbac";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/auth";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(["superadmin", "sekretaris"])(req);
  if (auth instanceof Response) return auth;
  const { id } = await params;

  const existing = await prisma.suratKeluar.findUnique({ where: { id } });
  if (!existing) return errorResponse("Surat keluar tidak ditemukan", 404);
  if (existing.status !== "disetujui") return errorResponse("Surat keluar harus disetujui terlebih dahulu");

  await prisma.suratKeluar.update({ where: { id }, data: { status: "dikirim" } });

  await prisma.approvalStep.create({
    data: { stepName: "Surat Dikirim", status: "approved", actorId: auth.payload.userId, suratKeluarId: id },
  });

  await prisma.activityLog.create({
    data: { action: "Menandai surat keluar sebagai dikirim", target: "SuratKeluar", targetId: id, actorId: auth.payload.userId },
  });

  return successResponse({ message: "Surat keluar ditandai sebagai dikirim" });
}
