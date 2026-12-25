import { NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth/jwt";

// AuthProvider calls this after OAuth login to sync the custom token into a
// middleware-readable httpOnly cookie.
export async function POST(request) {
  try {
    const { token } = await request.json();

    if (!token) {
      return NextResponse.json(
        { error: "Token required" },
        { status: 400 },
      );
    }

    // Only set the cookie if the supplied custom token is valid.
    try {
      verifyToken(token);
    } catch {
      return NextResponse.json(
        { error: "Invalid token" },
        { status: 401 },
      );
    }

    const response = NextResponse.json({ success: true });

    response.cookies.set("authToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Set cookie error:", error);
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 },
    );
  }
}
