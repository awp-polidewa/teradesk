import { NextRequest } from "next/server";
import { requireRole } from "@/lib/rbac";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/auth";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(["superadmin", "ketua", "sekretaris", "bendahara", "pengurus"])(req);
  if (auth instanceof Response) return auth;
  const { id } = await params;

  const item = await prisma.lPJ.findUnique({
    where: { id },
    include: {
      submitter: { select: { id: true, name: true } },
      proposal: { select: { id: true, judul: true } },
      realisasiAnggaran: true,
      dokumentasi: true,
      dokumenLpj: true,
      buktiPengeluaran: true,
      approvalTimeline: { include: { actor: { select: { id: true, name: true } } }, orderBy: { createdAt: "asc" } },
    },
  });

  if (!item || item.deletedAt) return errorResponse("LPJ tidak ditemukan", 404);
  return successResponse(item);
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(["superadmin", "sekretaris", "bendahara", "pengurus"])(req);
  if (auth instanceof Response) return auth;
  const { id } = await params;

  try {
    const body = await req.json();
    const existing = await prisma.lPJ.findUnique({ where: { id } });
    if (!existing || existing.deletedAt) return errorResponse("LPJ tidak ditemukan", 404);

    const data: any = {};
    if (body.judul !== undefined) data.judul = body.judul;
    if (body.deskripsi !== undefined) data.deskripsi = body.deskripsi;
    if (body.capaian !== undefined) data.capaian = body.capaian;
    if (body.jumlahPeserta !== undefined) data.jumlahPeserta = body.jumlahPeserta;
    if (body.totalRencana !== undefined) data.totalRencana = body.totalRencana;
    if (body.totalRealisasi !== undefined) data.totalRealisasi = body.totalRealisasi;
    data.selisihAnggaran = (data.totalRencana || existing.totalRencana) - (data.totalRealisasi || existing.totalRealisasi);

    if (existing.status === "ditolak") {
      data.status = "draft";
      data.rejectionReason = null;
    }

    const item = await prisma.lPJ.update({ where: { id }, data });
    return successResponse(item);
  } catch {
    return errorResponse("Gagal mengupdate LPJ", 500);
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(["superadmin", "sekretaris"])(req);
  if (auth instanceof Response) return auth;
  const { id } = await params;

  await prisma.lPJ.update({ where: { id }, data: { deletedAt: new Date() } });
  return successResponse({ message: "LPJ dihapus" });
}
