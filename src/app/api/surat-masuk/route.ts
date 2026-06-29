import { NextRequest } from "next/server";
import { requireRole } from "@/lib/rbac";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/auth";
import { createSuratMasukSchema, updateSuratMasukSchema } from "@/lib/validation";

export async function GET(req: NextRequest) {
  const auth = await requireRole(["superadmin", "ketua", "sekretaris", "bendahara", "pengurus"])(req);
  if (auth instanceof Response) return auth;

  const url = new URL(req.url);
  const page = parseInt(url.searchParams.get("page") || "1");
  const limit = parseInt(url.searchParams.get("limit") || "10");
  const search = url.searchParams.get("search") || "";
  const status = url.searchParams.get("status");
  const klasifikasi = url.searchParams.get("klasifikasi");

  const where: any = { deletedAt: null };
  if (search) {
    where.OR = [
      { nomorSurat: { contains: search } },
      { asalSurat: { contains: search } },
      { perihal: { contains: search } },
    ];
  }
  if (status) where.status = status;
  if (klasifikasi) where.klasifikasi = klasifikasi;

  const [items, total] = await Promise.all([
    prisma.suratMasuk.findMany({
      where,
      include: { creator: { select: { id: true, name: true } }, dispositions: { include: { assignedTo: { select: { id: true, name: true } } } } },
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: "desc" },
    }),
    prisma.suratMasuk.count({ where }),
  ]);

  return successResponse({ items, total, page, totalPages: Math.ceil(total / limit) });
}

export async function POST(req: NextRequest) {
  const auth = await requireRole(["superadmin", "sekretaris"])(req);
  if (auth instanceof Response) return auth;

  try {
    const body = await req.json();
    const parsed = createSuratMasukSchema.safeParse(body);
    if (!parsed.success) return errorResponse(parsed.error.issues[0]?.message || "Validasi gagal");

    // Get next agenda number for this year
    const year = new Date().getFullYear();
    const lastItem = await prisma.suratMasuk.findFirst({
      where: { createdAt: { gte: new Date(year, 0, 1) } },
      orderBy: { nomorAgenda: "desc" },
    });
    const nomorAgenda = (lastItem?.nomorAgenda || 0) + 1;

    const item = await prisma.suratMasuk.create({
      data: {
        ...parsed.data,
        nomorAgenda,
        tanggalSurat: new Date(parsed.data.tanggalSurat),
        tanggalTerima: new Date(parsed.data.tanggalTerima),
        createdBy: auth.payload.userId,
      },
      include: { creator: { select: { id: true, name: true } } },
    });

    await prisma.activityLog.create({
      data: { action: `Mencatat surat masuk ${parsed.data.nomorSurat}`, target: "SuratMasuk", targetId: item.id, actorId: auth.payload.userId },
    });

    return successResponse(item, 201);
  } catch (error) {
    console.error("Create surat masuk error:", error);
    return errorResponse("Gagal membuat surat masuk", 500);
  }
}
