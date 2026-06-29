import { NextRequest } from "next/server";
import { requireRole } from "@/lib/rbac";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/auth";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(["superadmin", "ketua"])(req);
  if (auth instanceof Response) return auth;
  const { id } = await params;

  try {
    const body = await req.json();
    if (!body.reason || body.reason.length < 10) return errorResponse("Alasan penolakan minimal 10 karakter");

    const existing = await prisma.suratKeluar.findUnique({ where: { id } });
    if (!existing) return errorResponse("Surat keluar tidak ditemukan", 404);
    if (existing.status !== "menunggu_persetujuan") return errorResponse("Surat keluar tidak menunggu persetujuan");

    await prisma.suratKeluar.update({ where: { id }, data: { status: "ditolak", rejectionReason: body.reason } });

    await prisma.approvalStep.create({
      data: { stepName: "Ditolak oleh Ketua", status: "rejected", notes: body.reason, actorId: auth.payload.userId, suratKeluarId: id },
    });

    await prisma.notification.create({
      data: { type: "warning", title: "Surat Keluar Ditolak", message: `Surat Keluar "${existing.perihal}" ditolak. Alasan: ${body.reason}`, link: `/surat-keluar/${id}`, userId: existing.createdBy },
    });

    await prisma.activityLog.create({
      data: { action: `Menolak surat keluar: ${existing.perihal}`, target: "SuratKeluar", targetId: id, actorId: auth.payload.userId },
    });

    return successResponse({ message: "Surat keluar ditolak" });
  } catch {
    return errorResponse("Gagal menolak surat keluar", 500);
  }
}
