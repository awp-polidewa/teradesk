import { NextRequest } from "next/server";
import { requireRole } from "@/lib/rbac";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/auth";
import { createSuratKeluarSchema } from "@/lib/validation";

export async function GET(req: NextRequest) {
  const auth = await requireRole(["superadmin", "ketua", "sekretaris", "bendahara", "pengurus"])(req);
  if (auth instanceof Response) return auth;

  const url = new URL(req.url);
  const page = parseInt(url.searchParams.get("page") || "1");
  const limit = parseInt(url.searchParams.get("limit") || "10");
  const search = url.searchParams.get("search") || "";
  const status = url.searchParams.get("status");

  const where: any = { deletedAt: null };
  if (search) {
    where.OR = [
      { nomorSurat: { contains: search } },
      { tujuan: { contains: search } },
      { perihal: { contains: search } },
    ];
  }
  if (status) where.status = status;

  const [items, total] = await Promise.all([
    prisma.suratKeluar.findMany({
      where,
      include: { creator: { select: { id: true, name: true } } },
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: "desc" },
    }),
    prisma.suratKeluar.count({ where }),
  ]);

  return successResponse({ items, total, page, totalPages: Math.ceil(total / limit) });
}

export async function POST(req: NextRequest) {
  const auth = await requireRole(["superadmin", "sekretaris"])(req);
  if (auth instanceof Response) return auth;

  try {
    const body = await req.json();
    const parsed = createSuratKeluarSchema.safeParse(body);
    if (!parsed.success) return errorResponse(parsed.error.issues[0]?.message || "Validasi gagal");

    const item = await prisma.suratKeluar.create({
      data: {
        ...parsed.data,
        tanggal: parsed.data.tanggal ? new Date(parsed.data.tanggal) : new Date(),
        createdBy: auth.payload.userId,
      },
      include: { creator: { select: { id: true, name: true } } },
    });

    await prisma.activityLog.create({
      data: { action: `Membuat surat keluar: ${parsed.data.perihal}`, target: "SuratKeluar", targetId: item.id, actorId: auth.payload.userId },
    });

    return successResponse(item, 201);
  } catch (error) {
    console.error("Create surat keluar error:", error);
    return errorResponse("Gagal membuat surat keluar", 500);
  }
}
