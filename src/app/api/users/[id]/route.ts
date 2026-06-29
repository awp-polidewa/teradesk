import { NextRequest } from "next/server";
import { requireRole } from "@/lib/rbac";
import { prisma } from "@/lib/prisma";
import { successResponse, errorResponse } from "@/lib/auth";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(["superadmin", "ketua", "sekretaris", "bendahara", "pengurus"])(req);
  if (auth instanceof Response) return auth;
  const { id } = await params;

  const user = await prisma.user.findUnique({
    where: { id },
    select: { id: true, name: true, email: true, role: true, status: true, nim: true, phone: true, division: true, avatarUrl: true, joinDate: true, lastLogin: true, createdAt: true },
  });

  if (!user) return errorResponse("Pengguna tidak ditemukan", 404);
  return successResponse(user);
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(["superadmin"])(req);
  if (auth instanceof Response) return auth;
  const { id } = await params;

  try {
    const body = await req.json();
    const { name, email, role, status, nim, phone, division } = body;

    const data: any = {};
    if (name !== undefined) data.name = name;
    if (email !== undefined) data.email = email;
    if (role !== undefined) data.role = role;
    if (status !== undefined) data.status = status;
    if (nim !== undefined) data.nim = nim;
    if (phone !== undefined) data.phone = phone;
    if (division !== undefined) data.division = division;

    if (body.password) {
      const { hashPassword } = await import("@/lib/auth");
      data.password = await hashPassword(body.password);
    }

    const user = await prisma.user.update({
      where: { id },
      data,
      select: { id: true, name: true, email: true, role: true, status: true },
    });

    await prisma.activityLog.create({
      data: { action: "Mengupdate pengguna", target: "User", targetId: user.id, actorId: auth.payload.userId },
    });

    return successResponse(user);
  } catch {
    return errorResponse("Gagal mengupdate pengguna", 500);
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireRole(["superadmin"])(req);
  if (auth instanceof Response) return auth;
  const { id } = await params;

  await prisma.user.update({
    where: { id },
    data: { status: "inactive" },
  });

  await prisma.activityLog.create({
    data: { action: "Menonaktifkan pengguna", target: "User", targetId: id, actorId: auth.payload.userId },
  });

  return successResponse({ message: "Pengguna dinonaktifkan" });
}
