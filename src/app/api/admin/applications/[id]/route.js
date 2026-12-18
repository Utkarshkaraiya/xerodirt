import { NextResponse } from "next/server";
import { adminAuthFromRequest, supabaseRequest } from "@/lib/supabase/server";
export const dynamic = "force-dynamic";
const statuses = ["pending", "under_review", "shortlisted", "documents_required", "approved", "rejected", "hired"];
export async function GET(request, { params }) {
  if (!await adminAuthFromRequest(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const rows = await supabaseRequest(`/rest/v1/partner_applications?id=eq.${params.id}&select=*&limit=1`);
    if (!rows?.length) return NextResponse.json({ error: "Application not found." }, { status: 404 });
    return NextResponse.json({ application: rows[0] });
  } catch (error) { return NextResponse.json({ error: error.message }, { status: 500 }); }
}
export async function PATCH(request, { params }) {
  if (!await adminAuthFromRequest(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const body = await request.json();
    if (!statuses.includes(body.status)) return NextResponse.json({ error: "Invalid status." }, { status: 400 });
    const rows = await supabaseRequest(`/rest/v1/partner_applications?id=eq.${params.id}`, {
      method: "PATCH", headers: { Prefer: "return=representation" },
      body: JSON.stringify({ status: body.status, admin_notes: String(body.adminNotes || "").slice(0, 4000), updated_at: new Date().toISOString() }),
    });
    return NextResponse.json({ application: rows?.[0] || null });
  } catch (error) { return NextResponse.json({ error: error.message }, { status: 500 }); }
}
