import { NextRequest } from "next/server";
import { requireRole } from "@/lib/rbac";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/auth";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(["superadmin", "ketua", "sekretaris", "bendahara", "pengurus"])(req);
  if (auth instanceof Response) return auth;
  const { id } = await params;

  const item = await prisma.suratMasuk.findUnique({
    where: { id },
    include: {
      creator: { select: { id: true, name: true } },
      dispositions: {
        include: {
          assignedTo: { select: { id: true, name: true } },
          assignedBy: { select: { id: true, name: true } },
        },
        orderBy: { createdAt: "desc" },
      },
      attachments: true,
    },
  });

  if (!item || item.deletedAt) return errorResponse("Surat masuk tidak ditemukan", 404);
  return successResponse(item);
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(["superadmin", "sekretaris"])(req);
  if (auth instanceof Response) return auth;
  const { id } = await params;

  try {
    const body = await req.json();
    const data: any = {};
    if (body.nomorSurat !== undefined) data.nomorSurat = body.nomorSurat;
    if (body.asalSurat !== undefined) data.asalSurat = body.asalSurat;
    if (body.tujuanSurat !== undefined) data.tujuanSurat = body.tujuanSurat;
    if (body.perihal !== undefined) data.perihal = body.perihal;
    if (body.klasifikasi !== undefined) data.klasifikasi = body.klasifikasi;
    if (body.keterangan !== undefined) data.keterangan = body.keterangan;
    if (body.status !== undefined) data.status = body.status;
    if (body.tanggalSurat) data.tanggalSurat = new Date(body.tanggalSurat);
    if (body.tanggalTerima) data.tanggalTerima = new Date(body.tanggalTerima);

    const item = await prisma.suratMasuk.update({
      where: { id },
      data,
      include: { creator: { select: { id: true, name: true } } },
    });

    return successResponse(item);
  } catch {
    return errorResponse("Gagal mengupdate surat masuk", 500);
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(["superadmin", "sekretaris"])(req);
  if (auth instanceof Response) return auth;
  const { id } = await params;

  await prisma.suratMasuk.update({
    where: { id },
    data: { deletedAt: new Date() },
  });

  await prisma.activityLog.create({
    data: { action: "Menghapus surat masuk", target: "SuratMasuk", targetId: id, actorId: auth.payload.userId },
  });

  return successResponse({ message: "Surat masuk dihapus" });
}
