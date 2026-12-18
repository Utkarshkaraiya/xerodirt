import { NextResponse } from "next/server";
import { randomBytes, randomUUID } from "node:crypto";
import { supabaseRequest } from "@/lib/supabase/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const BUCKET = "partner-documents";
const MAX_FILE_SIZE = 2 * 1024 * 1024;
const MAX_TOTAL_UPLOAD_SIZE = 4 * 1024 * 1024;
const ALLOWED = {
  "application/pdf": { ext: "pdf", signature: (b) => b.subarray(0, 5).toString() === "%PDF-" },
  "image/jpeg": { ext: "jpg", signature: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  "image/png": { ext: "png", signature: (b) => b.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10])) },
};
const str = (form, key) => String(form.get(key) || "").trim();
const validPhone = (v) => /^[6-9]\d{9}$/.test(v);

async function uploadPrivate(file, folder, label) {
  if (!file || typeof file.arrayBuffer !== "function" || file.size === 0) return null;
  if (file.size > MAX_FILE_SIZE) throw new Error(`${label}: file must be 2 MB or smaller.`);
  const buffer = Buffer.from(await file.arrayBuffer());
  const mime = Object.keys(ALLOWED).find((type) => ALLOWED[type].signature(buffer));
  if (!mime) throw new Error(`${label}: upload a valid PDF, JPG or PNG file.`);
  const path = `${folder}/${label}-${randomUUID()}.${ALLOWED[mime].ext}`;
  const response = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/${BUCKET}/${path}`, {
    method: "POST",
    headers: {
      apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
      Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
      "Content-Type": mime,
      "x-upsert": "false",
    },
    body: buffer,
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`${label}: secure upload failed.`);
  return path;
}

export async function POST(request) {
  const uploaded = [];
  try {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return NextResponse.json({ error: "Applications are temporarily unavailable. Please try again later." }, { status: 503 });
    }
    const form = await request.formData();
    // Honeypot: real users leave this hidden field blank.
    if (str(form, "website")) return NextResponse.json({ success: true });

    const data = {
      full_name: str(form, "fullName"),
      phone: str(form, "phone"),
      email: str(form, "email").toLowerCase() || null,
      date_of_birth: str(form, "dateOfBirth") || null,
      gender: str(form, "gender") || null,
      emergency_contact: str(form, "emergencyContact") || null,
      address: str(form, "address"),
      city: str(form, "city"),
      state: str(form, "state"),
      pincode: str(form, "pincode"),
      applicant_type: str(form, "applicantType"),
      position: str(form, "position"),
      experience: str(form, "experience") || null,
      availability: str(form, "availability") || null,
      languages: str(form, "languages").split(",").map((v) => v.trim()).filter(Boolean),
      expected_salary: Number(str(form, "expectedSalary")) || null,
    };

    if (data.full_name.length < 2 || data.full_name.length > 100) throw new Error("Enter your full name.");
    if (data.date_of_birth && !/^\d{4}-\d{2}-\d{2}$/.test(data.date_of_birth)) throw new Error("Enter a valid date of birth.");
    if (data.emergency_contact && !validPhone(data.emergency_contact)) throw new Error("Enter a valid emergency contact number.");
    if (!validPhone(data.phone)) throw new Error("Enter a valid 10-digit Indian mobile number.");
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) throw new Error("Enter a valid email address.");
    if (data.address.length < 5 || !data.city || !data.state || !/^\d{6}$/.test(data.pincode)) throw new Error("Complete your address, city, state and 6-digit PIN code.");
    if (!["field", "office"].includes(data.applicant_type)) throw new Error("Choose a valid applicant category.");
    if (!data.position || data.position.length > 100) throw new Error("Choose the position you are applying for.");
    if (str(form, "privacyConsent") !== "true") throw new Error("Please accept the privacy notice to submit your application.");

    const totalUploadSize = ["aadhaar", "pan", "photo"].reduce((sum, key) => { const file = form.get(key); return sum + (file && typeof file.size === "number" ? file.size : 0); }, 0);
    if (totalUploadSize > MAX_TOTAL_UPLOAD_SIZE) throw new Error("The combined size of all uploads must be 4 MB or less.");

    const id = randomUUID();
    const applicationNumber = `XD${randomBytes(4).toString("hex").toUpperCase()}`;
    const docs = [
      ["aadhaar", "aadhaar_file_path"],
      ["pan", "pan_file_path"],
      ["photo", "photo_file_path"],
    ];
    for (const [field, column] of docs) {
      const path = await uploadPrivate(form.get(field), id, field);
      if (path) { data[column] = path; uploaded.push(path); }
    }

    const now = new Date().toISOString();
    const payload = {
      id,
      application_number: applicationNumber,
      ...data,
      privacy_consent: true,
      identity_consent: str(form, "identityConsent") === "true",
      consent_timestamp: now,
      privacy_notice_version: "2026-12-18-v1",
      status: "pending",
    };
    await supabaseRequest("/rest/v1/partner_applications", {
      method: "POST",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify(payload),
    });
    return NextResponse.json({ success: true, applicationNumber });
  } catch (error) {
    if (uploaded.length && process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/${BUCKET}`, {
        method: "DELETE",
        headers: { apikey: process.env.SUPABASE_SERVICE_ROLE_KEY, Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({ prefixes: uploaded }),
      }).catch(() => {});
    }
    return NextResponse.json({ error: error.message || "Unable to submit application." }, { status: 400 });
  }
}
