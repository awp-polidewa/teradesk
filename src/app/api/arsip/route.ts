import { NextRequest } from "next/server";
import { requireRole } from "@/lib/rbac";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const auth = await requireRole(["superadmin", "ketua", "sekretaris", "bendahara", "pengurus"])(req);
  if (auth instanceof Response) return auth;

  const url = new URL(req.url);
  const page = parseInt(url.searchParams.get("page") || "1");
  const limit = parseInt(url.searchParams.get("limit") || "20");
  const search = url.searchParams.get("search") || "";
  const kategori = url.searchParams.get("kategori");

  const where: any = { deletedAt: null };
  if (search) {
    where.OR = [
      { namaDokumen: { contains: search } },
      { tags: { contains: search } },
      { deskripsi: { contains: search } },
    ];
  }
  if (kategori) where.kategori = kategori;

  const [items, total] = await Promise.all([
    prisma.arsipItem.findMany({
      where,
      include: { uploader: { select: { id: true, name: true } } },
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: "desc" },
    }),
    prisma.arsipItem.count({ where }),
  ]);

  return successResponse({ items, total, page, totalPages: Math.ceil(total / limit) });
}

export async function POST(req: NextRequest) {
  const auth = await requireRole(["superadmin", "sekretaris"])(req);
  if (auth instanceof Response) return auth;

  try {
    const body = await req.json();
    const { namaDokumen, kategori, deskripsi, tanggalDokumen, tags, fileName, fileUrl, fileSize, fileType } = body;

    if (!namaDokumen || !kategori || !fileName || !fileUrl) {
      return errorResponse("Field wajib tidak lengkap");
    }

    const item = await prisma.arsipItem.create({
      data: {
        namaDokumen,
        kategori,
        deskripsi,
        tanggalDokumen: tanggalDokumen ? new Date(tanggalDokumen) : null,
        tags,
        fileName,
        fileUrl,
        fileSize: fileSize || 0,
        fileType: fileType || "application/octet-stream",
        uploadedBy: auth.payload.userId,
      },
      include: { uploader: { select: { id: true, name: true } } },
    });

    await prisma.activityLog.create({
      data: { action: `Mengupload arsip: ${namaDokumen}`, target: "ArsipItem", targetId: item.id, actorId: auth.payload.userId },
    });

    return successResponse(item, 201);
  } catch (error) {
    console.error("Upload arsip error:", error);
    return errorResponse("Gagal mengupload arsip", 500);
  }
}
