import { NextRequest } from "next/server";
import { requireRole } from "@/lib/rbac";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/auth";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(["superadmin", "ketua", "bendahara"])(req);
  if (auth instanceof Response) return auth;
  const { id } = await params;

  const body = await req.json();
  if (!body.reason || body.reason.length < 10) return errorResponse("Alasan penolakan minimal 10 karakter");

  const existing = await prisma.lPJ.findUnique({ where: { id } });
  if (!existing) return errorResponse("LPJ tidak ditemukan", 404);

  await prisma.lPJ.update({ where: { id }, data: { status: "ditolak", rejectionReason: body.reason } });

  await prisma.approvalStep.create({
    data: { stepName: "Ditolak", status: "rejected", notes: body.reason, actorId: auth.payload.userId, lpjId: id },
  });

  await prisma.notification.create({
    data: { type: "warning", title: "LPJ Ditolak", message: `LPJ "${existing.judul}" ditolak. Alasan: ${body.reason}`, link: `/lpj/${id}`, userId: existing.submittedBy },
  });

  return successResponse({ message: "LPJ ditolak" });
}
