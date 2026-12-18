# XeroDirt Partner Recruitment Portal

This implementation adds a recruitment portal to the existing Next.js App Router site.

## Routes added

- `/partner/` — public recruitment landing page
- `/partner/apply/` — two-step application form
- `/partner/success/` — submission confirmation
- `/privacy/partner-applications/` — recruitment privacy notice draft
- `/admin/partners/` — HR sign-in and application dashboard

## Important deployment change

The original `next.config.mjs` used `output: 'export'`. That setting disables Next.js server route handlers. It has been removed. `netlify.toml` now enables `@netlify/plugin-nextjs`, so Netlify must build this project using the Next.js runtime rather than static export.

## Supabase setup

1. Create a Supabase project.
2. Open SQL Editor and run `supabase/partner-recruitment.sql`.
3. In Storage, create a bucket named `partner-documents`.
4. Set the bucket to **private** (Public bucket OFF).
5. Set a 2 MB per-file limit and 4 MB combined upload limit and allow only `application/pdf`, `image/jpeg`, `image/png`.
6. Do not add public read policies. The server uses the service-role key to upload and issue short-lived signed URLs.
7. Add the environment variables below to `.env.local` for local development and to Netlify Site configuration for production.

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVER_ONLY_SERVICE_ROLE_KEY
```

Never put the service-role key in a `NEXT_PUBLIC_` variable or client-side file.

## HR admin setup

1. In Supabase Authentication, create an HR user with email/password.
2. Assign the user's **app_metadata** claim `role: admin` using a trusted Supabase admin process. Do not use user-editable `user_metadata` for this role.
3. HR signs in at `/admin/partners/`.
4. Admin session is stored in an HttpOnly, Secure-in-production, SameSite=Strict cookie and expires after one hour. There is no refresh flow in this first implementation; HR signs in again after expiry.

## Application data and documents

- Applicant phone numbers are collected but are **not OTP-verified** in this version.
- Aadhaar, PAN and photo upload controls appear on the initial application form. All three are optional. Aadhaar/PAN should not be mandatory unless the specific purpose and lawful basis have been reviewed. Masked Aadhaar is preferable where suitable.
- Aadhaar/PAN numbers are not copied into plain-text database fields. Uploaded files are stored in a private bucket.
- The admin dashboard requests a 60-second signed URL only after admin authentication.
- The public application endpoint validates basic fields and file signatures, but production launch still needs a real rate limiter and bot protection (for example, Cloudflare Turnstile verified server-side), plus an operational retention/deletion process and malware scanning for uploaded files.
- No SMS, email or WhatsApp notification provider has been wired in yet.

## Local test

```bash
npm install
npm run dev
```

Open `http://localhost:3000/partner/`.

## Production deploy

1. Add the Supabase environment variables in Netlify.
2. Ensure the Netlify Next.js plugin is active for the site.
3. Deploy the branch containing these changes.
4. Test an application using non-sensitive test documents first.
5. Verify that the files are private: a direct public storage URL must not work.
6. Test HR login, list, applicant detail, status update and signed document view.
7. Only then publish the recruitment URL.

## Before launch checklist

- [ ] Supabase project and SQL schema configured.
- [ ] Private `partner-documents` bucket configured.
- [ ] Netlify environment variables configured.
- [ ] HR account created and `app_metadata.role=admin` assigned.
- [ ] Recruitment privacy notice reviewed by Indian privacy/legal counsel.
- [ ] Aadhaar/PAN collection purpose, lawful basis, alternatives and retention period approved.
- [ ] SMS OTP provider integrated if verified phone numbers are required.
- [ ] Server-side rate limiting and CAPTCHA/bot protection enabled.
- [ ] Malware scanning and retention/deletion workflow implemented.
- [ ] Test application and admin workflow completed in production.

This is a first implementation, not a claim of legal compliance or a fully production-hardened hiring system.
