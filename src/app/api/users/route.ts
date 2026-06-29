import { NextRequest } from "next/server";
import { getAuthUser, requireRole } from "@/lib/rbac";
import { prisma } from "@/lib/prisma";
import { hashPassword, successResponse, errorResponse } from "@/lib/auth";
import { createUserSchema, updateUserSchema } from "@/lib/validation";

const ALL_ROLES = ["superadmin", "ketua", "sekretaris", "bendahara", "pengurus", "anggota"] as const;

export async function GET(req: NextRequest) {
  const auth = await requireRole(["superadmin", "ketua", "sekretaris"])(req);
  if (auth instanceof Response) return auth;

  const url = new URL(req.url);
  const page = parseInt(url.searchParams.get("page") || "1");
  const limit = parseInt(url.searchParams.get("limit") || "10");
  const search = url.searchParams.get("search") || "";
  const status = url.searchParams.get("status");
  const role = url.searchParams.get("role");

  const where: any = { deletedAt: null };
  if (search) {
    where.OR = [
      { name: { contains: search } },
      { email: { contains: search } },
    ];
  }
  if (status) where.status = status;
  if (role) where.role = role;

  const [users, total] = await Promise.all([
    prisma.user.findMany({
      where,
      select: { id: true, name: true, email: true, role: true, status: true, division: true, joinDate: true, lastLogin: true },
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: "desc" },
    }),
    prisma.user.count({ where }),
  ]);

  return successResponse({ users, total, page, totalPages: Math.ceil(total / limit) });
}

export async function POST(req: NextRequest) {
  const auth = await requireRole(["superadmin"])(req);
  if (auth instanceof Response) return auth;

  try {
    const body = await req.json();
    const parsed = createUserSchema.safeParse(body);
    if (!parsed.success) return errorResponse(parsed.error.issues[0]?.message || "Validasi gagal");

    const { name, email, password, role, nim, phone, division } = parsed.data;

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return errorResponse("Email sudah terdaftar");

    const hashed = await hashPassword(password);
    const user = await prisma.user.create({
      data: { name, email, password: hashed, role, nim, phone, division },
      select: { id: true, name: true, email: true, role: true, status: true, createdAt: true },
    });

    // Log
    await prisma.activityLog.create({
      data: { action: "Membuat pengguna", target: "User", targetId: user.id, actorId: auth.payload.userId },
    });

    return successResponse(user, 201);
  } catch (error) {
    console.error("Create user error:", error);
    return errorResponse("Gagal membuat pengguna", 500);
  }
}
