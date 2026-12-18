"use client";
import { useMemo, useState } from "react";
import styles from "@/app/(main)/partner/partner.module.css";

const fieldRoles = ["Cleaning Executive", "Housekeeping Staff", "Deep Cleaning Specialist", "Sofa & Carpet Cleaning Technician", "Team Supervisor"];
const officeRoles = ["Sales Executive", "Business Development Executive", "Customer Support Executive", "Operations Manager", "City Coordinator"];
const cities = ["Pune", "Bengaluru", "Mumbai", "Hyderabad", "Chennai", "Delhi NCR", "Other"];

function Field({ label, required, children, hint }) { return <label className={styles.field}><span>{label}{required && <i> *</i>}</span>{children}{hint && <small>{hint}</small>}</label>; }

export default function ApplicationForm() {
  const [step, setStep] = useState(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [values, setValues] = useState({ applicantType: "field", fullName: "", phone: "", email: "", dateOfBirth: "", gender: "", address: "", city: "Pune", otherCity: "", state: "Maharashtra", pincode: "", position: "Cleaning Executive", experience: "", languages: "", availability: "Full-time", expectedSalary: "", emergencyContact: "", privacyConsent: false, identityConsent: false });
  const [files, setFiles] = useState({ aadhaar: null, pan: null, photo: null });
  const roles = useMemo(() => values.applicantType === "field" ? fieldRoles : officeRoles, [values.applicantType]);
  const update = (key, value) => setValues((old) => ({ ...old, [key]: value }));
  const changeType = (type) => setValues((old) => ({ ...old, applicantType: type, position: type === "field" ? fieldRoles[0] : officeRoles[0] }));
  const next = () => { setError(""); if (!values.fullName.trim() || !/^[6-9]\d{9}$/.test(values.phone) || !values.address.trim() || !values.city || !values.state.trim() || !/^\d{6}$/.test(values.pincode)) { setError("Please complete all required personal and address fields. Use a valid 10-digit Indian mobile number and 6-digit PIN code."); return; } setStep(2); window.scrollTo({ top: 0, behavior: "smooth" }); };
  async function submit(event) {
    event.preventDefault(); setError("");
    if (!values.privacyConsent) { setError("Please read and accept the recruitment privacy notice."); return; }
    if ((files.aadhaar || files.pan) && !values.identityConsent) { setError("Please confirm the purpose of processing the identity documents you have chosen to upload."); return; }
    setBusy(true);
    try {
      const body = new FormData();
      Object.entries(values).forEach(([key, value]) => body.set(key, String(value ?? "")));
      body.set("city", values.city === "Other" ? values.otherCity : values.city);
      body.set("identityConsent", String(values.identityConsent));
      body.set("privacyConsent", String(values.privacyConsent));
      Object.entries(files).forEach(([key, file]) => { if (file) body.append(key, file); });
      const response = await fetch("/api/partner", { method: "POST", body });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to submit your application.");
      window.location.assign(`/partner/success/?application=${encodeURIComponent(result.applicationNumber || "")}`);
    } catch (e) { setError(e.message); setBusy(false); }
  }
  const fileInput = (key, label, hint) => <Field label={label} hint={hint}><input className={styles.fileInput} type="file" accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" onChange={(e) => setFiles((old) => ({ ...old, [key]: e.target.files?.[0] || null }))} /><small>{files[key]?.name || "No file selected · PDF, JPG or PNG · Max 2 MB each · 4 MB total"}</small></Field>;

  return <form className={styles.applicationForm} onSubmit={submit}>
    <div className={styles.formProgress}><div><span>STEP {step} OF 2</span><b>{step === 1 ? "Your details" : "Role & documents"}</b></div><div className={styles.progressTrack}><i style={{ width: step === 1 ? "50%" : "100%" }} /></div></div>
    {step === 1 ? <>
      <div className={styles.formSection}><span className={styles.formSectionNo}>01</span><div><h2>Personal information</h2><p>How can our team reach you?</p></div></div>
      <div className={styles.formGrid}>
        <Field label="Full name" required><input value={values.fullName} onChange={(e) => update("fullName", e.target.value)} placeholder="As per your identity document" autoComplete="name" required maxLength={100} /></Field>
        <Field label="Mobile number" required hint="Use an active Indian mobile number."><div className={styles.phoneInput}><span>+91</span><input value={values.phone} onChange={(e) => update("phone", e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="98765 43210" inputMode="numeric" required /></div></Field>
        <Field label="Email address"><input type="email" value={values.email} onChange={(e) => update("email", e.target.value)} placeholder="you@example.com" autoComplete="email" /></Field>
        <Field label="Date of birth"><input type="date" value={values.dateOfBirth} onChange={(e) => update("dateOfBirth", e.target.value)} /></Field>
        <Field label="Gender (optional)"><select value={values.gender} onChange={(e) => update("gender", e.target.value)}><option value="">Prefer not to say</option><option>Female</option><option>Male</option><option>Other</option></select></Field>
        <Field label="Emergency contact (optional)"><input value={values.emergencyContact} onChange={(e) => update("emergencyContact", e.target.value)} placeholder="10-digit mobile number" inputMode="numeric" maxLength={10} /></Field>
      </div>
      <div className={styles.formSection}><span className={styles.formSectionNo}>02</span><div><h2>Current address</h2><p>Where are you currently based?</p></div></div>
      <div className={styles.formGrid}>
        <Field label="Address" required><textarea value={values.address} onChange={(e) => update("address", e.target.value)} placeholder="House / street / area" rows={3} required /></Field>
        <div className={styles.formStack}><Field label="City" required><select value={values.city} onChange={(e) => update("city", e.target.value)}>{cities.map((city) => <option key={city}>{city}</option>)}</select></Field>{values.city === "Other" && <Field label="Enter your city" required><input value={values.otherCity} onChange={(e) => update("otherCity", e.target.value)} required /></Field>}<Field label="State" required><input value={values.state} onChange={(e) => update("state", e.target.value)} required /></Field><Field label="PIN code" required><input value={values.pincode} onChange={(e) => update("pincode", e.target.value.replace(/\D/g, "").slice(0, 6))} inputMode="numeric" required /></Field></div>
      </div>
      <button type="button" className={styles.primaryButton + " " + styles.formButton} onClick={next}>Continue to role details <span>→</span></button>
    </> : <>
      <div className={styles.formSection}><span className={styles.formSectionNo}>03</span><div><h2>What kind of work interests you?</h2><p>Select the team you would like to join.</p></div></div>
      <div className={styles.typeChoices}><button type="button" className={values.applicantType === "field" ? styles.typeActive : ""} onClick={() => changeType("field")}><b>Field team</b><span>Cleaning, technicians & supervisors</span></button><button type="button" className={values.applicantType === "office" ? styles.typeActive : ""} onClick={() => changeType("office")}><b>Office team</b><span>Sales, support & operations</span></button></div>
      <div className={styles.formGrid}>
        <Field label="Position applying for" required><select value={values.position} onChange={(e) => update("position", e.target.value)}>{roles.map((role) => <option key={role}>{role}</option>)}</select></Field>
        <Field label="Work availability"><select value={values.availability} onChange={(e) => update("availability", e.target.value)}><option>Full-time</option><option>Part-time</option><option>Flexible</option><option>Contract / project basis</option></select></Field>
        <Field label="Previous experience" hint="Mention relevant work, years of experience or write Fresher."><textarea value={values.experience} onChange={(e) => update("experience", e.target.value)} rows={3} placeholder="Tell us briefly about your experience" maxLength={1000} /></Field>
        <Field label="Languages known" hint="Separate languages with commas."><input value={values.languages} onChange={(e) => update("languages", e.target.value)} placeholder="Hindi, English, Marathi" /></Field>
        <Field label="Expected monthly salary (₹)"><input type="number" min="0" max="1000000" value={values.expectedSalary} onChange={(e) => update("expectedSalary", e.target.value)} placeholder="e.g. 18000" /></Field>
      </div>
      <div className={styles.formSection}><span className={styles.formSectionNo}>04</span><div><h2>Supporting documents</h2><p>Upload clear copies if available. Identity documents are optional at this stage.</p></div></div>
      <div className={styles.documentGrid}>{fileInput("aadhaar", "Aadhaar card (optional)", "Masked Aadhaar is preferred where suitable. Do not upload if you do not wish to provide it at this stage.")}{fileInput("pan", "PAN card (optional)", "Only provide this if relevant to the role or hiring process.")}{fileInput("photo", "Profile photograph (optional)", "A recent photograph helps our team identify your application.")}</div>
      {(files.aadhaar || files.pan) && <label className={styles.consentRow}><input type="checkbox" checked={values.identityConsent} onChange={(e) => update("identityConsent", e.target.checked)} /><span>I voluntarily provide the selected identity document(s) for recruitment identity verification. I understand the purpose and can ask XeroDirt about the handling and retention of these documents.</span></label>}
      <label className={styles.consentRow}><input type="checkbox" checked={values.privacyConsent} onChange={(e) => update("privacyConsent", e.target.checked)} /><span>I have read the <a href="/privacy/partner-applications/" target="_blank" rel="noreferrer">Recruitment Privacy Notice</a> and consent to XeroDirt using my application information to assess and contact me about this opportunity. *</span></label>
      <div className={styles.formActions}><button type="button" className={styles.backButton} onClick={() => { setStep(1); setError(""); window.scrollTo({ top: 0, behavior: "smooth" }); }}>← Back</button><button type="submit" className={styles.primaryButton} disabled={busy}>{busy ? "Submitting…" : "Submit application"} <span>↗</span></button></div>
    </>}
    <input type="text" name="website" tabIndex={-1} autoComplete="off" className={styles.honeypot} aria-hidden="true" />
    {error && <p className={styles.formError} role="alert">{error}</p>}
    <p className={styles.formFootnote}>Your information is handled securely and is accessible only to authorized recruitment personnel. Submitting this form does not guarantee employment.</p>
  </form>;
}
