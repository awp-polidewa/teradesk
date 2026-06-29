import { NextRequest } from "next/server";
import { requireRole } from "@/lib/rbac";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/auth";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(["superadmin", "ketua", "bendahara"])(req);
  if (auth instanceof Response) return auth;
  const { id } = await params;

  try {
    const body = await req.json();
    if (!body.reason || body.reason.length < 10) return errorResponse("Alasan penolakan minimal 10 karakter");

    const existing = await prisma.proposal.findUnique({ where: { id } });
    if (!existing) return errorResponse("Proposal tidak ditemukan", 404);
    if (!["menunggu_review_bendahara", "menunggu_persetujuan_ketua"].includes(existing.status)) {
      return errorResponse("Proposal tidak dapat ditolak pada status ini");
    }

    await prisma.proposal.update({ where: { id }, data: { status: "ditolak", rejectionReason: body.reason } });

    await prisma.approvalStep.create({
      data: { stepName: "Ditolak", status: "rejected", notes: body.reason, actorId: auth.payload.userId, proposalId: id },
    });

    await prisma.notification.create({
      data: { type: "warning", title: "Proposal Ditolak", message: `Proposal "${existing.judul}" ditolak. Alasan: ${body.reason}`, link: `/proposal/${id}`, userId: existing.submittedBy },
    });

    return successResponse({ message: "Proposal ditolak" });
  } catch {
    return errorResponse("Gagal menolak proposal", 500);
  }
}
