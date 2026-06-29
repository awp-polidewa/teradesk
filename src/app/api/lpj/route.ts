import { NextRequest } from "next/server";
import { requireRole } from "@/lib/rbac";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/auth";
import { createLPJSchema } from "@/lib/validation";

export async function GET(req: NextRequest) {
  const auth = await requireRole(["superadmin", "ketua", "sekretaris", "bendahara", "pengurus"])(req);
  if (auth instanceof Response) return auth;

  const url = new URL(req.url);
  const page = parseInt(url.searchParams.get("page") || "1");
  const limit = parseInt(url.searchParams.get("limit") || "10");
  const search = url.searchParams.get("search") || "";
  const status = url.searchParams.get("status");

  const where: any = { deletedAt: null };

  if (auth.payload.role === "pengurus") {
    where.submittedBy = auth.payload.userId;
  }

  if (search) where.judul = { contains: search };
  if (status) where.status = status;

  const [items, total] = await Promise.all([
    prisma.lPJ.findMany({
      where,
      include: {
        submitter: { select: { id: true, name: true } },
        proposal: { select: { id: true, judul: true } },
      },
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: "desc" },
    }),
    prisma.lPJ.count({ where }),
  ]);

  return successResponse({ items, total, page, totalPages: Math.ceil(total / limit) });
}

export async function POST(req: NextRequest) {
  const auth = await requireRole(["superadmin", "sekretaris", "bendahara", "pengurus"])(req);
  if (auth instanceof Response) return auth;

  try {
    const body = await req.json();
    const parsed = createLPJSchema.safeParse(body);
    if (!parsed.success) return errorResponse(parsed.error.issues[0]?.message || "Validasi gagal");

    const { realisasiAnggaran, ...data } = parsed.data;
    let totalRealisasi = data.totalRealisasi || 0;
    if (realisasiAnggaran && realisasiAnggaran.length > 0) {
      totalRealisasi = realisasiAnggaran.reduce((sum, item) => sum + item.realisasi, 0);
    }

    const selisih = (data.totalRencana || 0) - totalRealisasi;

    const item = await prisma.lPJ.create({
      data: {
        ...data,
        totalRealisasi,
        selisihAnggaran: selisih,
        tanggalPelaksanaan: new Date(data.tanggalPelaksanaan),
        submittedBy: auth.payload.userId,
        realisasiAnggaran: realisasiAnggaran ? {
          create: realisasiAnggaran.map((item) => ({
            uraian: item.uraian,
            rencana: item.rencana || 0,
            realisasi: item.realisasi || 0,
            selisih: (item.rencana || 0) - (item.realisasi || 0),
            keterangan: item.keterangan,
          })),
        } : undefined,
      },
      include: { submitter: { select: { id: true, name: true } } },
    });

    await prisma.activityLog.create({
      data: { action: `Membuat LPJ: ${data.judul}`, target: "LPJ", targetId: item.id, actorId: auth.payload.userId },
    });

    return successResponse(item, 201);
  } catch (error) {
    console.error("Create LPJ error:", error);
    return errorResponse("Gagal membuat LPJ", 500);
  }
}
