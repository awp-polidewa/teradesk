import { NextRequest } from "next/server";
import { requireRole } from "@/lib/rbac";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/auth";
import { createProposalSchema } from "@/lib/validation";

export async function GET(req: NextRequest) {
  const auth = await requireRole(["superadmin", "ketua", "sekretaris", "bendahara", "pengurus"])(req);
  if (auth instanceof Response) return auth;

  const url = new URL(req.url);
  const page = parseInt(url.searchParams.get("page") || "1");
  const limit = parseInt(url.searchParams.get("limit") || "10");
  const search = url.searchParams.get("search") || "";
  const status = url.searchParams.get("status");

  const where: any = { deletedAt: null };
  
  // Pengurus can only see own proposals
  if (auth.payload.role === "pengurus") {
    where.submittedBy = auth.payload.userId;
  }
  
  if (search) {
    where.OR = [
      { judul: { contains: search } },
      { divisi: { contains: search } },
    ];
  }
  if (status) where.status = status;

  const [items, total] = await Promise.all([
    prisma.proposal.findMany({
      where,
      include: {
        submitter: { select: { id: true, name: true } },
        anggaranItems: true,
      },
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: "desc" },
    }),
    prisma.proposal.count({ where }),
  ]);

  return successResponse({ items, total, page, totalPages: Math.ceil(total / limit) });
}

export async function POST(req: NextRequest) {
  const auth = await requireRole(["superadmin", "sekretaris", "pengurus"])(req);
  if (auth instanceof Response) return auth;

  try {
    const body = await req.json();
    const parsed = createProposalSchema.safeParse(body);
    if (!parsed.success) return errorResponse(parsed.error.issues[0]?.message || "Validasi gagal");

    const { anggaranItems, ...data } = parsed.data;

    // Calculate total from items if provided
    let totalAnggaran = data.totalAnggaran || 0;
    if (anggaranItems && anggaranItems.length > 0) {
      totalAnggaran = anggaranItems.reduce((sum, item) => sum + item.jumlah, 0);
    }

    const item = await prisma.proposal.create({
      data: {
        ...data,
        totalAnggaran,
        tanggalMulai: new Date(data.tanggalMulai),
        tanggalSelesai: new Date(data.tanggalSelesai),
        submittedBy: auth.payload.userId,
        anggaranItems: anggaranItems ? {
          create: anggaranItems.map((item) => ({
            uraian: item.uraian,
            volume: item.volume || 1,
            satuan: item.satuan || "unit",
            hargaSatuan: item.hargaSatuan,
            jumlah: item.jumlah,
          })),
        } : undefined,
      },
      include: { submitter: { select: { id: true, name: true } }, anggaranItems: true },
    });

    await prisma.activityLog.create({
      data: { action: `Membuat proposal: ${data.judul}`, target: "Proposal", targetId: item.id, actorId: auth.payload.userId },
    });

    return successResponse(item, 201);
  } catch (error) {
    console.error("Create proposal error:", error);
    return errorResponse("Gagal membuat proposal", 500);
  }
}
