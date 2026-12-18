const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

export function assertSupabaseConfigured() {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY || !SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error("Supabase is not configured. Add the required environment variables.");
  }
}

export async function supabaseRequest(path, options = {}) {
  assertSupabaseConfigured();
  const response = await fetch(`${SUPABASE_URL}${path}`, {
    ...options,
    cache: "no-store",
    headers: {
      apikey: SUPABASE_SERVICE_ROLE_KEY,
      Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
  });
  const text = await response.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  if (!response.ok) {
    throw new Error(data?.message || data?.error_description || data?.error || "Supabase request failed.");
  }
  return data;
}

export async function verifyAdminToken(token) {
  if (!token) return null;
  assertSupabaseConfigured();
  const response = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
    headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!response.ok) return null;
  const user = await response.json();
  return user?.app_metadata?.role === "admin" ? user : null;
}

export async function adminAuthFromRequest(request) {
  const token = request.cookies.get("xd_admin_session")?.value;
  return verifyAdminToken(token);
}
