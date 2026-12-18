import { NextResponse } from "next/server";
import { adminAuthFromRequest, supabaseRequest } from "@/lib/supabase/server";
export const dynamic = "force-dynamic";
export async function GET(request) {
  if (!await adminAuthFromRequest(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const url = new URL(request.url);
    const status = url.searchParams.get("status");
    const city = url.searchParams.get("city");
    const search = url.searchParams.get("search");
    const params = new URLSearchParams({ select: "id,application_number,full_name,phone,email,city,state,applicant_type,position,status,created_at", order: "created_at.desc", limit: "200" });
    if (status && status !== "all") params.set("status", `eq.${status}`);
    if (city) params.set("city", `ilike.*${city.replace(/[*,()]/g, "")}*`);
    if (search) params.set("or", `(full_name.ilike.*${search}*,phone.ilike.*${search}*,application_number.ilike.*${search}*)`);
    const rows = await supabaseRequest(`/rest/v1/partner_applications?${params.toString()}`);
    return NextResponse.json({ applications: rows || [] });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
