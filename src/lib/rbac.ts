import { cookies } from "next/headers";
import { verifyAccessToken, verifyRefreshToken, generateAccessToken, unauthorizedResponse, type JwtPayload } from "./auth";

export async function getAuthUser(): Promise<{ payload: JwtPayload; accessToken: string } | null> {
  const cookieStore = await cookies();
  let accessToken = cookieStore.get("access_token")?.value;

  if (!accessToken) {
    // Try refresh
    const refreshToken = cookieStore.get("refresh_token")?.value;
    if (!refreshToken) return null;

    try {
      const payload = verifyRefreshToken(refreshToken);
      accessToken = generateAccessToken({ userId: payload.userId, email: payload.email, role: payload.role });
      // Set new access token
      cookieStore.set("access_token", accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 15 * 60,
        path: "/",
      });
      return { payload, accessToken };
    } catch {
      return null;
    }
  }

  try {
    const payload = verifyAccessToken(accessToken);
    return { payload, accessToken };
  } catch {
    // Token expired, try refresh
    const refreshToken = cookieStore.get("refresh_token")?.value;
    if (!refreshToken) return null;

    try {
      const payload = verifyRefreshToken(refreshToken);
      accessToken = generateAccessToken({ userId: payload.userId, email: payload.email, role: payload.role });
      cookieStore.set("access_token", accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 15 * 60,
        path: "/",
      });
      return { payload, accessToken };
    } catch {
      return null;
    }
  }
}

export function requireRole(allowedRoles: string[]) {
  return async (request: Request) => {
    const auth = await getAuthUser();
    if (!auth) return unauthorizedResponse();
    if (!allowedRoles.includes(auth.payload.role)) return unauthorizedResponse("Forbidden: insufficient role");
    return auth;
  };
}
