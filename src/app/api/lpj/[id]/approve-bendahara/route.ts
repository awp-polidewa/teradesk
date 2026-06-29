import { NextRequest } from "next/server";
import { requireRole } from "@/lib/rbac";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/auth";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(["superadmin", "bendahara"])(req);
  if (auth instanceof Response) return auth;
  const { id } = await params;

  const existing = await prisma.lPJ.findUnique({ where: { id } });
  if (!existing) return errorResponse("LPJ tidak ditemukan", 404);
  if (existing.status !== "menunggu_review_bendahara") return errorResponse("LPJ tidak menunggu review bendahara");

  const body = await req.json();
  await prisma.lPJ.update({ where: { id }, data: { status: "menunggu_persetujuan_ketua" } });

  await prisma.approvalStep.create({
    data: { stepName: "Review Keuangan Bendahara", status: "approved", notes: body.notes, actorId: auth.payload.userId, lpjId: id },
  });

  const ketua = await prisma.user.findFirst({ where: { role: "ketua", status: "active" } });
  if (ketua) {
    await prisma.notification.create({
      data: { type: "approval", title: "LPJ Siap Disetujui Ketua", message: `LPJ "${existing.judul}" siap untuk persetujuan akhir.`, link: `/lpj/${id}`, userId: ketua.id },
    });
  }

  return successResponse({ message: "LPJ disetujui bendahara" });
}
