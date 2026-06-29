import { NextRequest } from "next/server";
import { requireRole } from "@/lib/rbac";
import { prisma } from "@/lib/prisma";
import { successResponse } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const auth = await requireRole(["superadmin", "ketua", "sekretaris", "bendahara", "pengurus", "anggota"])(req);
  if (auth instanceof Response) return auth;

  const role = auth.payload.role;
  const userId = auth.payload.userId;

  // Count queries
  const [totalUsers, totalSuratMasuk, totalSuratKeluar, totalProposal, totalLPJ, totalArsip] = await Promise.all([
    prisma.user.count({ where: { status: "active" } }),
    prisma.suratMasuk.count({ where: { deletedAt: null } }),
    prisma.suratKeluar.count({ where: { deletedAt: null } }),
    prisma.proposal.count({ where: { deletedAt: null } }),
    prisma.lPJ.count({ where: { deletedAt: null } }),
    prisma.arsipItem.count({ where: { deletedAt: null } }),
  ]);

  const pendingApprovals = await prisma.suratKeluar.count({
    where: { status: "menunggu_persetujuan", deletedAt: null },
  });

  const pendingProposalBendahara = await prisma.proposal.count({
    where: { status: "menunggu_review_bendahara", deletedAt: null },
  });

  const pendingProposalKetua = await prisma.proposal.count({
    where: { status: "menunggu_persetujuan_ketua", deletedAt: null },
  });

  const pendingLPJBendahara = await prisma.lPJ.count({
    where: { status: "menunggu_review_bendahara", deletedAt: null },
  });

  const pendingLPJKetua = await prisma.lPJ.count({
    where: { status: "menunggu_persetujuan_ketua", deletedAt: null },
  });

  // My items (for Pengurus)
  const myProposals = await prisma.proposal.count({
    where: { submittedBy: userId, deletedAt: null },
  });

  const myPendingProposals = await prisma.proposal.count({
    where: { submittedBy: userId, status: { in: ["menunggu_review_bendahara", "menunggu_persetujuan_ketua"] }, deletedAt: null },
  });

  // Recent activity
  const recentActivity = await prisma.activityLog.findMany({
    take: 10,
    orderBy: { createdAt: "desc" },
    include: { actor: { select: { id: true, name: true } } },
  });

  // Pending items
  const pendingItems = await prisma.suratKeluar.findMany({
    where: { status: "menunggu_persetujuan", deletedAt: null },
    take: 5,
    include: { creator: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
  });

  const stats = {
    totalUsers,
    totalSuratMasuk,
    totalSuratKeluar,
    totalProposal,
    totalLPJ,
    totalArsip,
    pendingApprovals,
    pendingProposalBendahara,
    pendingProposalKetua,
    pendingLPJBendahara,
    pendingLPJKetua,
    myProposals,
    myPendingProposals,
    recentActivity,
    pendingItems,
  };

  return successResponse(stats);
}
