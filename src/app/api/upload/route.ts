import { NextRequest } from "next/server";
import { requireRole } from "@/lib/rbac";
import { successResponse, errorResponse } from "@/lib/auth";
import { writeFile, mkdir } from "fs/promises";
import { existsSync } from "fs";
import path from "path";

export async function POST(req: NextRequest) {
  const auth = await requireRole(["superadmin", "sekretaris"])(req);
  if (auth instanceof Response) return auth;

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) return errorResponse("File tidak ditemukan");

    const maxSize = 50 * 1024 * 1024; // 50MB
    if (file.size > maxSize) return errorResponse("File terlalu besar (maks 50MB)");

    // Create uploads directory
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    if (!existsSync(uploadDir)) {
      await mkdir(uploadDir, { recursive: true });
    }

    // Generate unique filename
    const ext = path.extname(file.name);
    const filename = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}${ext}`;
    const filepath = path.join(uploadDir, filename);

    // Save file
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await writeFile(filepath, buffer);

    return successResponse({
      fileName: file.name,
      fileUrl: `/uploads/${filename}`,
      fileSize: file.size,
      fileType: file.type,
    });
  } catch (error) {
    console.error("Upload error:", error);
    return errorResponse("Gagal mengupload file", 500);
  }
}
