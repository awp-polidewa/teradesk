import { NextRequest } from "next/server";
import { requireRole } from "@/lib/rbac";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/auth";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(["superadmin", "ketua", "sekretaris", "bendahara", "pengurus"])(req);
  if (auth instanceof Response) return auth;
  const { id } = await params;

  const item = await prisma.suratKeluar.findUnique({
    where: { id },
    include: {
      creator: { select: { id: true, name: true } },
      attachments: true,
      approvalTimeline: { include: { actor: { select: { id: true, name: true } } }, orderBy: { createdAt: "asc" } },
    },
  });

  if (!item || item.deletedAt) return errorResponse("Surat keluar tidak ditemukan", 404);
  return successResponse(item);
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(["superadmin", "sekretaris"])(req);
  if (auth instanceof Response) return auth;
  const { id } = await params;

  try {
    const body = await req.json();
    const existing = await prisma.suratKeluar.findUnique({ where: { id } });
    if (!existing || existing.deletedAt) return errorResponse("Surat keluar tidak ditemukan", 404);
    if (existing.status !== "draft" && existing.status !== "ditolak") return errorResponse("Hanya draft yang bisa diedit");

    const data: any = {};
    if (body.tujuan !== undefined) data.tujuan = body.tujuan;
    if (body.perihal !== undefined) data.perihal = body.perihal;
    if (body.jenisSurat !== undefined) data.jenisSurat = body.jenisSurat;
    if (body.isiRingkas !== undefined) data.isiRingkas = body.isiRingkas;

    const item = await prisma.suratKeluar.update({ where: { id }, data });

    if (existing.status === "ditolak") {
      await prisma.suratKeluar.update({ where: { id }, data: { status: "draft", rejectionReason: null } });
    }

    return successResponse(item);
  } catch {
    return errorResponse("Gagal mengupdate surat keluar", 500);
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(["superadmin", "sekretaris"])(req);
  if (auth instanceof Response) return auth;
  const { id } = await params;

  await prisma.suratKeluar.update({ where: { id }, data: { deletedAt: new Date() } });
  return successResponse({ message: "Surat keluar dihapus" });
}
