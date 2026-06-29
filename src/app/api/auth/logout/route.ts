import { clearAuthCookies, successResponse } from "@/lib/auth";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";

export async function POST() {
  try {
    const cookieStore = await cookies();
    const refreshToken = cookieStore.get("refresh_token")?.value;

    if (refreshToken) {
      // Clear refresh token in DB
      await prisma.user.updateMany({
        where: { refreshToken },
        data: { refreshToken: null },
      });
    }

    await clearAuthCookies();
    return successResponse({ message: "Logout berhasil" });
  } catch {
    await clearAuthCookies();
    return successResponse({ message: "Logout berhasil" });
  }
}
