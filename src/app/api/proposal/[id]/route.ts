import { NextRequest } from "next/server";
import { requireRole } from "@/lib/rbac";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/auth";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(["superadmin", "ketua", "sekretaris", "bendahara", "pengurus"])(req);
  if (auth instanceof Response) return auth;
  const { id } = await params;

  const item = await prisma.proposal.findUnique({
    where: { id },
    include: {
      submitter: { select: { id: true, name: true } },
      anggaranItems: true,
      attachments: true,
      approvalTimeline: { include: { actor: { select: { id: true, name: true } } }, orderBy: { createdAt: "asc" } },
      lpj: true,
    },
  });

  if (!item || item.deletedAt) return errorResponse("Proposal tidak ditemukan", 404);
  return successResponse(item);
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(["superadmin", "sekretaris", "pengurus"])(req);
  if (auth instanceof Response) return auth;
  const { id } = await params;

  try {
    const body = await req.json();
    const existing = await prisma.proposal.findUnique({ where: { id } });
    if (!existing || existing.deletedAt) return errorResponse("Proposal tidak ditemukan", 404);
    if (existing.submittedBy !== auth.payload.userId && auth.payload.role !== "superadmin" && auth.payload.role !== "sekretaris") {
      return errorResponse("Anda tidak berhak mengedit proposal ini");
    }

    const data: any = {};
    if (body.judul !== undefined) data.judul = body.judul;
    if (body.deskripsi !== undefined) data.deskripsi = body.deskripsi;
    if (body.divisi !== undefined) data.divisi = body.divisi;
    if (body.lokasi !== undefined) data.lokasi = body.lokasi;
    if (body.targetPeserta !== undefined) data.targetPeserta = body.targetPeserta;
    if (body.tujuan !== undefined) data.tujuan = body.tujuan;
    if (body.totalAnggaran !== undefined) data.totalAnggaran = body.totalAnggaran;
    if (body.tanggalMulai) data.tanggalMulai = new Date(body.tanggalMulai);
    if (body.tanggalSelesai) data.tanggalSelesai = new Date(body.tanggalSelesai);

    if (existing.status === "ditolak") {
      data.status = "draft";
      data.rejectionReason = null;
    }

    const item = await prisma.proposal.update({ where: { id }, data, include: { submitter: { select: { id: true, name: true } } } });
    return successResponse(item);
  } catch {
    return errorResponse("Gagal mengupdate proposal", 500);
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(["superadmin", "sekretaris"])(req);
  if (auth instanceof Response) return auth;
  const { id } = await params;

  await prisma.proposal.update({ where: { id }, data: { deletedAt: new Date() } });
  return successResponse({ message: "Proposal dihapus" });
}
