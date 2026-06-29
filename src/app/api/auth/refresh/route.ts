import { cookies } from "next/headers";
import {
  verifyRefreshToken,
  generateAccessToken,
  generateRefreshToken,
  setAuthCookies,
  successResponse,
  unauthorizedResponse,
} from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST() {
  try {
    const cookieStore = await cookies();
    const currentRefreshToken = cookieStore.get("refresh_token")?.value;

    if (!currentRefreshToken) {
      return unauthorizedResponse("No refresh token");
    }

    // Verify the token
    let payload;
    try {
      payload = verifyRefreshToken(currentRefreshToken);
    } catch {
      return unauthorizedResponse("Invalid refresh token");
    }

    // Verify it matches DB
    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
    });

    if (!user || user.refreshToken !== currentRefreshToken) {
      return unauthorizedResponse("Token revoked");
    }

    const tokenPayload = { userId: user.id, email: user.email, role: user.role };
    const newAccessToken = generateAccessToken(tokenPayload);
    const newRefreshToken = generateRefreshToken(tokenPayload);

    await prisma.user.update({
      where: { id: user.id },
      data: { refreshToken: newRefreshToken },
    });

    await setAuthCookies(newAccessToken, newRefreshToken);

    return successResponse({ accessToken: newAccessToken });
  } catch {
    return unauthorizedResponse("Failed to refresh token");
  }
}
