import { NextRequest } from "next/server";
import { requireRole } from "@/lib/rbac";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/auth";

// Submit proposal for approval
export async function POST_SUBMIT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(["superadmin", "sekretaris", "pengurus"])(req);
  if (auth instanceof Response) return auth;
  const { id } = await params;

  const existing = await prisma.proposal.findUnique({ where: { id } });
  if (!existing) return errorResponse("Proposal tidak ditemukan", 404);
  if (existing.status !== "draft") return errorResponse("Hanya draft yang bisa diajukan");

  await prisma.proposal.update({ where: { id }, data: { status: "menunggu_review_bendahara" } });

  await prisma.approvalStep.create({ data: { stepName: "Pengajuan Proposal", status: "pending", proposalId: id } });

  const bendahara = await prisma.user.findFirst({ where: { role: "bendahara", status: "active" } });
  if (bendahara) {
    await prisma.notification.create({
      data: { type: "approval", title: "Proposal Menunggu Review", message: `Proposal "${existing.judul}" menunggu review keuangan.`, link: `/proposal/${id}`, userId: bendahara.id },
    });
  }

  await prisma.activityLog.create({ data: { action: `Mengajukan proposal: ${existing.judul}`, target: "Proposal", targetId: id, actorId: auth.payload.userId } });

  return successResponse({ message: "Proposal diajukan untuk review" });
}

// Approve by Bendahara
export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(["superadmin", "bendahara"])(req);
  if (auth instanceof Response) return auth;
  const { id } = await params;

  const body = await req.json();
  const existing = await prisma.proposal.findUnique({ where: { id } });
  if (!existing) return errorResponse("Proposal tidak ditemukan", 404);
  if (existing.status !== "menunggu_review_bendahara") return errorResponse("Proposal tidak menunggu review bendahara");

  await prisma.proposal.update({ where: { id }, data: { status: "menunggu_persetujuan_ketua" } });

  await prisma.approvalStep.create({
    data: { stepName: "Review Bendahara", status: "approved", notes: body.notes, actorId: auth.payload.userId, proposalId: id },
  });

  const ketua = await prisma.user.findFirst({ where: { role: "ketua", status: "active" } });
  if (ketua) {
    await prisma.notification.create({
      data: { type: "approval", title: "Proposal Siap Disetujui", message: `Proposal "${existing.judul}" siap untuk persetujuan akhir.`, link: `/proposal/${id}`, userId: ketua.id },
    });
  }

  return successResponse({ message: "Proposal disetujui oleh bendahara" });
}
