import { NextResponse } from "next/server";
import { verifyAdminToken } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function POST(request) {
  try {
    const { email, password } = await request.json();
    if (!email || !password) return NextResponse.json({ error: "Enter your email and password." }, { status: 400 });
    const response = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: { apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
      cache: "no-store",
    });
    const result = await response.json();
    if (!response.ok || !result.access_token) return NextResponse.json({ error: "Invalid login details." }, { status: 401 });
    const user = await verifyAdminToken(result.access_token);
    if (!user) return NextResponse.json({ error: "This account is not authorized for HR administration." }, { status: 403 });
    const res = NextResponse.json({ success: true, email: user.email });
    res.cookies.set("xd_admin_session", result.access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: Math.min(Number(result.expires_in) || 3600, 3600),
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Unable to sign in. Check the server configuration." }, { status: 500 });
  }
}
