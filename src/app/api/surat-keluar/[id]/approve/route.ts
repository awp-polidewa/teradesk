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
    const existing = await prisma.suratKeluar.findUnique({ where: { id } });
    if (!existing) return errorResponse("Surat keluar tidak ditemukan", 404);
    if (existing.status !== "menunggu_persetujuan") return errorResponse("Surat keluar tidak menunggu persetujuan");

    const year = new Date().getFullYear();
    const month = new Date().getMonth() + 1;
    const monthRoman = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"][month];
    const count = await prisma.suratKeluar.count({
      where: { status: "disetujui", createdAt: { gte: new Date(year, 0, 1) } },
    });
    const nomorSurat = `${String(count + 1).padStart(3, "0")}/BEM-FT/${monthRoman}/${year}`;

    await prisma.suratKeluar.update({
      where: { id },
      data: { status: "disetujui", nomorSurat, rejectionReason: null },
    });

    await prisma.approvalStep.create({
      data: { stepName: "Disetujui oleh Ketua", status: "approved", notes: body.notes, actorId: auth.payload.userId, suratKeluarId: id },
    });

    await prisma.notification.create({
      data: {
        type: "success",
        title: "Surat Keluar Disetujui",
        message: `Surat Keluar "${existing.perihal}" telah disetujui.`,
        link: `/surat-keluar/${id}`,
        userId: existing.createdBy,
      },
    });

    await prisma.activityLog.create({
      data: { action: `Menyetujui surat keluar: ${existing.perihal}`, target: "SuratKeluar", targetId: id, actorId: auth.payload.userId },
    });

    return successResponse({ message: "Surat keluar disetujui", nomorSurat });
  } catch (error) {
    console.error("Approve SK error:", error);
    return errorResponse("Gagal menyetujui", 500);
  }
}
