"use client";
import { useMemo, useState } from "react";
import { usePartnerLanguage } from "@/context/PartnerLanguageContext";
import styles from "@/app/(main)/partner/partner.module.css";

function Field({ label, required, children, hint }) {
  return (
    <label className={styles.field}>
      <span>
        {label}
        {required && <i> *</i>}
      </span>
      {children}
      {hint && <small>{hint}</small>}
    </label>
  );
}

export default function ApplicationForm() {
  const { language, t } = usePartnerLanguage();
  const f = t.form;

  const [step, setStep] = useState(1);
  const [busy, setBusy] = useState(false);
  const [errorState, setErrorState] = useState(null);
  const [values, setValues] = useState({
    applicantType: "field",
    fullName: "",
    phone: "",
    email: "",
    dateOfBirth: "",
    gender: "",
    address: "",
    city: "Pune",
    otherCity: "",
    state: "Maharashtra",
    pincode: "",
    position: "Cleaning Executive",
    experience: "",
    languages: "",
    availability: "Full-time",
    expectedSalary: "",
    emergencyContact: "",
    privacyConsent: false,
    identityConsent: false,
  });
  const [files, setFiles] = useState({ aadhaar: null, pan: null, photo: null });

  const roles = useMemo(
    () => (values.applicantType === "field" ? f.fieldRoles : f.officeRoles),
    [values.applicantType, f.fieldRoles, f.officeRoles]
  );

  const errorMessage = useMemo(() => {
    if (!errorState) return "";
    if (errorState.key) return f.errors[errorState.key] || f.errors.submitFailed;
    const raw = errorState.message || "";
    return f.errors.serverErrors?.[raw] || raw || f.errors.submitFailed;
  }, [errorState, f.errors]);

  const update = (key, value) => setValues((old) => ({ ...old, [key]: value }));

  const changeType = (type) =>
    setValues((old) => ({
      ...old,
      applicantType: type,
      position:
        type === "field" ? f.fieldRoles[0].value : f.officeRoles[0].value,
    }));

  const next = () => {
    setErrorState(null);
    if (
      !values.fullName.trim() ||
      !/^[6-9]\d{9}$/.test(values.phone) ||
      !values.address.trim() ||
      !values.city ||
      (values.city === "Other" && !values.otherCity.trim()) ||
      !values.state.trim() ||
      !/^\d{6}$/.test(values.pincode)
    ) {
      setErrorState({ key: "step1Required" });
      return;
    }
    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  async function submit(event) {
    event.preventDefault();
    setErrorState(null);
    if (!values.privacyConsent) {
      setErrorState({ key: "privacyRequired" });
      return;
    }
    if ((files.aadhaar || files.pan) && !values.identityConsent) {
      setErrorState({ key: "identityRequired" });
      return;
    }
    setBusy(true);
    try {
      const body = new FormData();
      Object.entries(values).forEach(([key, value]) =>
        body.set(key, String(value ?? ""))
      );
      body.set("city", values.city === "Other" ? values.otherCity : values.city);
      body.set("identityConsent", String(values.identityConsent));
      body.set("privacyConsent", String(values.privacyConsent));
      Object.entries(files).forEach(([key, file]) => {
        if (file) body.append(key, file);
      });
      const response = await fetch("/api/partner", { method: "POST", body });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Unable to submit your application.");
      }
      window.location.assign(
        `/partner/success/?application=${encodeURIComponent(
          result.applicationNumber || ""
        )}&lang=${encodeURIComponent(language)}`
      );
    } catch (e) {
      setErrorState({ message: e.message });
      setBusy(false);
    }
  }

  const fileInput = (key, label, hint) => (
    <Field label={label} hint={hint}>
      <input
        className={styles.fileInput}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
        onChange={(e) =>
          setFiles((old) => ({ ...old, [key]: e.target.files?.[0] || null }))
        }
      />
      <small>{files[key]?.name || f.noFileSelected}</small>
    </Field>
  );

  return (
    <form className={styles.applicationForm} onSubmit={submit}>
      <div className={styles.formProgress}>
        <div>
          <span>{f.stepLabel(step)}</span>
          <b>{step === 1 ? f.stepTitle1 : f.stepTitle2}</b>
        </div>
        <div className={styles.progressTrack}>
          <i style={{ width: step === 1 ? "50%" : "100%" }} />
        </div>
      </div>

      {step === 1 ? (
        <>
          <div className={styles.formSection}>
            <span className={styles.formSectionNo}>01</span>
            <div>
              <h2>{f.section1Title}</h2>
              <p>{f.section1Desc}</p>
            </div>
          </div>
          <div className={styles.formGrid}>
            <Field label={f.fullName} required>
              <input
                value={values.fullName}
                onChange={(e) => update("fullName", e.target.value)}
                placeholder={f.fullNamePlaceholder}
                autoComplete="name"
                required
                maxLength={100}
              />
            </Field>
            <Field label={f.phone} required hint={f.phoneHint}>
              <div className={styles.phoneInput}>
                <span>+91</span>
                <input
                  value={values.phone}
                  onChange={(e) =>
                    update("phone", e.target.value.replace(/\D/g, "").slice(0, 10))
                  }
                  placeholder={f.phonePlaceholder}
                  inputMode="numeric"
                  required
                />
              </div>
            </Field>
            <Field label={f.email}>
              <input
                type="email"
                value={values.email}
                onChange={(e) => update("email", e.target.value)}
                placeholder={f.emailPlaceholder}
                autoComplete="email"
              />
            </Field>
            <Field label={f.dateOfBirth}>
              <input
                type="date"
                value={values.dateOfBirth}
                onChange={(e) => update("dateOfBirth", e.target.value)}
              />
            </Field>
            <Field label={f.gender}>
              <select
                value={values.gender}
                onChange={(e) => update("gender", e.target.value)}
              >
                {f.genderOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label={f.emergencyContact}>
              <input
                value={values.emergencyContact}
                onChange={(e) =>
                  update(
                    "emergencyContact",
                    e.target.value.replace(/\D/g, "").slice(0, 10)
                  )
                }
                placeholder={f.emergencyContactPlaceholder}
                inputMode="numeric"
                maxLength={10}
              />
            </Field>
          </div>

          <div className={styles.formSection}>
            <span className={styles.formSectionNo}>02</span>
            <div>
              <h2>{f.section2Title}</h2>
              <p>{f.section2Desc}</p>
            </div>
          </div>
          <div className={styles.formGrid}>
            <Field label={f.address} required>
              <textarea
                value={values.address}
                onChange={(e) => update("address", e.target.value)}
                placeholder={f.addressPlaceholder}
                rows={3}
                required
              />
            </Field>
            <div className={styles.formStack}>
              <Field label={f.city} required>
                <select
                  value={values.city}
                  onChange={(e) => update("city", e.target.value)}
                >
                  {f.cityOptions.map((city) => (
                    <option key={city.value} value={city.value}>
                      {city.label}
                    </option>
                  ))}
                </select>
              </Field>
              {values.city === "Other" && (
                <Field label={f.otherCity} required>
                  <input
                    value={values.otherCity}
                    onChange={(e) => update("otherCity", e.target.value)}
                    required
                  />
                </Field>
              )}
              <Field label={f.state} required>
                <input
                  value={values.state}
                  onChange={(e) => update("state", e.target.value)}
                  required
                />
              </Field>
              <Field label={f.pincode} required>
                <input
                  value={values.pincode}
                  onChange={(e) =>
                    update(
                      "pincode",
                      e.target.value.replace(/\D/g, "").slice(0, 6)
                    )
                  }
                  inputMode="numeric"
                  required
                />
              </Field>
            </div>
          </div>

          <button
            type="button"
            className={styles.primaryButton + " " + styles.formButton}
            onClick={next}
          >
            {f.continueButton} <span>→</span>
          </button>
        </>
      ) : (
        <>
          <div className={styles.formSection}>
            <span className={styles.formSectionNo}>03</span>
            <div>
              <h2>{f.section3Title}</h2>
              <p>{f.section3Desc}</p>
            </div>
          </div>
          <div className={styles.typeChoices}>
            <button
              type="button"
              className={values.applicantType === "field" ? styles.typeActive : ""}
              onClick={() => changeType("field")}
            >
              <b>{f.fieldTeamTitle}</b>
              <span>{f.fieldTeamDesc}</span>
            </button>
            <button
              type="button"
              className={values.applicantType === "office" ? styles.typeActive : ""}
              onClick={() => changeType("office")}
            >
              <b>{f.officeTeamTitle}</b>
              <span>{f.officeTeamDesc}</span>
            </button>
          </div>
          <div className={styles.formGrid}>
            <Field label={f.position} required>
              <select
                value={values.position}
                onChange={(e) => update("position", e.target.value)}
              >
                {roles.map((role) => (
                  <option key={role.value} value={role.value}>
                    {role.label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label={f.availability}>
              <select
                value={values.availability}
                onChange={(e) => update("availability", e.target.value)}
              >
                {f.availabilityOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label={f.experience} hint={f.experienceHint}>
              <textarea
                value={values.experience}
                onChange={(e) => update("experience", e.target.value)}
                rows={3}
                placeholder={f.experiencePlaceholder}
                maxLength={1000}
              />
            </Field>
            <Field label={f.languages} hint={f.languagesHint}>
              <input
                value={values.languages}
                onChange={(e) => update("languages", e.target.value)}
                placeholder={f.languagesPlaceholder}
              />
            </Field>
            <Field label={f.expectedSalary}>
              <input
                type="number"
                min="0"
                max="1000000"
                value={values.expectedSalary}
                onChange={(e) => update("expectedSalary", e.target.value)}
                placeholder={f.expectedSalaryPlaceholder}
              />
            </Field>
          </div>

          <div className={styles.formSection}>
            <span className={styles.formSectionNo}>04</span>
            <div>
              <h2>{f.section4Title}</h2>
              <p>{f.section4Desc}</p>
            </div>
          </div>
          <div className={styles.documentGrid}>
            {fileInput("aadhaar", f.aadhaarLabel, f.aadhaarHint)}
            {fileInput("pan", f.panLabel, f.panHint)}
            {fileInput("photo", f.photoLabel, f.photoHint)}
          </div>

          {(files.aadhaar || files.pan) && (
            <label className={styles.consentRow}>
              <input
                type="checkbox"
                checked={values.identityConsent}
                onChange={(e) => update("identityConsent", e.target.checked)}
              />
              <span>{f.identityConsent}</span>
            </label>
          )}

          <label className={styles.consentRow}>
            <input
              type="checkbox"
              checked={values.privacyConsent}
              onChange={(e) => update("privacyConsent", e.target.checked)}
            />
            <span>
              {f.privacyConsentBefore}
              <a
                href={`/privacy/partner-applications/?lang=${encodeURIComponent(
                  language
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                {f.privacyConsentLink}
              </a>
              {f.privacyConsentAfter}
            </span>
          </label>

          <div className={styles.formActions}>
            <button
              type="button"
              className={styles.backButton}
              onClick={() => {
                setStep(1);
                setErrorState(null);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              {f.backButton}
            </button>
            <button
              type="submit"
              className={styles.primaryButton}
              disabled={busy}
            >
              {busy ? f.submittingButton : f.submitButton} <span>↗</span>
            </button>
          </div>
        </>
      )}

      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className={styles.honeypot}
        aria-hidden="true"
      />
      {errorMessage && (
        <p className={styles.formError} role="alert">
          {errorMessage}
        </p>
      )}
      <p className={styles.formFootnote}>{f.footnote}</p>
    </form>
  );
}
