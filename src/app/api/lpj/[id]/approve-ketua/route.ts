import { NextRequest } from "next/server";
import { requireRole } from "@/lib/rbac";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/auth";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(["superadmin", "ketua"])(req);
  if (auth instanceof Response) return auth;
  const { id } = await params;

  const existing = await prisma.lPJ.findUnique({ where: { id } });
  if (!existing) return errorResponse("LPJ tidak ditemukan", 404);
  if (existing.status !== "menunggu_persetujuan_ketua") return errorResponse("LPJ tidak menunggu persetujuan ketua");

  const body = await req.json();
  await prisma.lPJ.update({ where: { id }, data: { status: "selesai" } });

  await prisma.approvalStep.create({
    data: { stepName: "Persetujuan Ketua", status: "approved", notes: body.notes, actorId: auth.payload.userId, lpjId: id },
  });

  await prisma.notification.create({
    data: { type: "success", title: "LPJ Disetujui", message: `LPJ "${existing.judul}" telah disetujui.`, link: `/lpj/${id}`, userId: existing.submittedBy },
  });

  await prisma.activityLog.create({ data: { action: `Menyetujui LPJ: ${existing.judul}`, target: "LPJ", targetId: id, actorId: auth.payload.userId } });

  return successResponse({ message: "LPJ disetujui" });
}
