import { NextRequest } from "next/server";
import { requireRole } from "@/lib/rbac";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/auth";
import { readFile } from "fs/promises";
import { existsSync } from "fs";
import path from "path";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(["superadmin", "ketua", "sekretaris", "bendahara", "pengurus"])(req);
  if (auth instanceof Response) return auth;
  const { id } = await params;

  const item = await prisma.arsipItem.findUnique({
    where: { id },
    include: { uploader: { select: { id: true, name: true } } },
  });

  if (!item || item.deletedAt) return errorResponse("Arsip tidak ditemukan", 404);
  return successResponse(item);
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(["superadmin"])(req);
  if (auth instanceof Response) return auth;
  const { id } = await params;

  await prisma.arsipItem.update({ where: { id }, data: { deletedAt: new Date() } });
  return successResponse({ message: "Arsip dihapus" });
}

// Download file
export async function GET_DOWNLOAD(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(["superadmin", "ketua", "sekretaris", "bendahara", "pengurus"])(req);
  if (auth instanceof Response) return auth;
  const { id } = await params;

  const item = await prisma.arsipItem.findUnique({ where: { id } });
  if (!item || item.deletedAt) return errorResponse("Arsip tidak ditemukan", 404);

  const filePath = path.join(process.cwd(), "public", item.fileUrl);
  if (!existsSync(filePath)) return errorResponse("File tidak ditemukan", 404);

  const fileBuffer = await readFile(filePath);
  return new Response(fileBuffer, {
    headers: {
      "Content-Type": item.fileType,
      "Content-Disposition": `attachment; filename="${item.fileName}"`,
      "Content-Length": String(item.fileSize),
    },
  });
}
