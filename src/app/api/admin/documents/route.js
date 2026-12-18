import { NextResponse } from "next/server";
import { adminAuthFromRequest, supabaseRequest } from "@/lib/supabase/server";
export const dynamic = "force-dynamic";
export async function POST(request) {
  if (!await adminAuthFromRequest(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const { path } = await request.json();
    if (typeof path !== "string" || !/^[0-9a-f-]{36}\/(aadhaar|pan|photo)-[0-9a-f-]{36}\.(pdf|jpg|png)$/i.test(path)) {
      return NextResponse.json({ error: "Invalid document path." }, { status: 400 });
    }
    const result = await supabaseRequest(`/storage/v1/object/sign/partner-documents/${path}`, {
      method: "POST", body: JSON.stringify({ expiresIn: 60 }),
    });
    const signed = result?.signedURL || result?.signedUrl;
    if (!signed) throw new Error("Could not create a secure document link.");
    return NextResponse.json({ url: signed.startsWith("http") ? signed : `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1${signed}` });
  } catch (error) { return NextResponse.json({ error: error.message }, { status: 500 }); }
}
