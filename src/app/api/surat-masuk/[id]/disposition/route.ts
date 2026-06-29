import { NextRequest } from "next/server";
import { requireRole } from "@/lib/rbac";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/auth";
import { dispositionSchema } from "@/lib/validation";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(["superadmin", "ketua", "sekretaris"])(req);
  if (auth instanceof Response) return auth;
  const { id } = await params;

  try {
    const body = await req.json();
    const parsed = dispositionSchema.safeParse(body);
    if (!parsed.success) return errorResponse(parsed.error.issues[0]?.message || "Validasi gagal");

    const suratMasuk = await prisma.suratMasuk.findUnique({ where: { id } });
    if (!suratMasuk || suratMasuk.deletedAt) return errorResponse("Surat masuk tidak ditemukan", 404);

    const dispositions = await Promise.all(
      parsed.data.assignedToIds.map((userId) =>
        prisma.disposition.create({
          data: {
            suratMasukId: id,
            assignedToId: userId,
            assignedById: auth.payload.userId,
            instructions: parsed.data.instructions,
            deadlineDate: parsed.data.deadlineDate ? new Date(parsed.data.deadlineDate) : null,
          },
        })
      )
    );

    await prisma.suratMasuk.update({ where: { id }, data: { status: "didisposisi" } });

    await Promise.all(
      parsed.data.assignedToIds.map((userId) =>
        prisma.notification.create({
          data: {
            type: "info",
            title: "Disposisi Surat Masuk",
            message: `Surat Masuk ${suratMasuk.nomorSurat} didisposisikan kepada Anda.`,
            link: `/surat-masuk/${id}`,
            userId,
          },
        })
      )
    );

    await prisma.activityLog.create({
      data: { action: "Disposisi surat masuk", target: "SuratMasuk", targetId: id, actorId: auth.payload.userId },
    });

    return successResponse(dispositions, 201);
  } catch (error) {
    console.error("Disposition error:", error);
    return errorResponse("Gagal disposisi", 500);
  }
}
