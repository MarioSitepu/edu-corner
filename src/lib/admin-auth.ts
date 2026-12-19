import { jwtVerify } from "jose";
import type { NextRequest } from "next/server";

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "your-secret-key-change-in-production"
);

export async function verifyAdminRequest(request: NextRequest) {
  try {
    const token = request.cookies.get("admin_token")?.value;
    if (!token) {
      return { authenticated: false as const, error: "Unauthorized" };
    }
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return { authenticated: true as const, user: payload };
  } catch {
    return { authenticated: false as const, error: "Invalid token" };
  }
}
