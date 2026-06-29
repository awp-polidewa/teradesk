import { NextRequest } from "next/server";
import { requireRole } from "@/lib/rbac";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/auth";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(["superadmin", "ketua"])(req);
  if (auth instanceof Response) return auth;
  const { id } = await params;

  const body = await req.json();
  const existing = await prisma.proposal.findUnique({ where: { id } });
  if (!existing) return errorResponse("Proposal tidak ditemukan", 404);
  if (existing.status !== "menunggu_persetujuan_ketua") return errorResponse("Proposal tidak menunggu persetujuan ketua");

  await prisma.proposal.update({ where: { id }, data: { status: "disetujui" } });

  await prisma.approvalStep.create({
    data: { stepName: "Persetujuan Ketua", status: "approved", notes: body.notes, actorId: auth.payload.userId, proposalId: id },
  });

  await prisma.notification.create({
    data: { type: "success", title: "Proposal Disetujui", message: `Proposal "${existing.judul}" telah disetujui.`, link: `/proposal/${id}`, userId: existing.submittedBy },
  });

  await prisma.activityLog.create({ data: { action: `Menyetujui proposal: ${existing.judul}`, target: "Proposal", targetId: id, actorId: auth.payload.userId } });

  return successResponse({ message: "Proposal disetujui" });
}
