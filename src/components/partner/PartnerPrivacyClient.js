"use client";

import { useEffect } from "react";
import { usePartnerLanguage } from "@/context/PartnerLanguageContext";
import styles from "@/app/(main)/partner/partner.module.css";

export default function PartnerPrivacyClient() {
  const { t } = usePartnerLanguage();
  const p = t.privacy;

  useEffect(() => {
    document.title = t.meta.privacyTitle;
  }, [t.meta.privacyTitle]);

  return (
    <article
      className={styles.section}
      style={{ maxWidth: 900, margin: "0 auto", lineHeight: 1.8 }}
    >
      <span className={styles.kicker}>{p.kicker}</span>
      <h1 style={{ fontSize: 42, margin: "18px 0" }}>{p.title}</h1>
      <p style={{ color: "#71817b", marginBottom: 24 }}>{p.versionNote}</p>

      {p.sections.map((section) => (
        <div key={section.heading} style={{ marginBottom: 20 }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>
            {section.heading}
          </h2>
          <p>{section.body}</p>
        </div>
      ))}

      <div style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>
          {p.contactHeading}
        </h2>
        <p>
          {p.contactBefore}
          <a
            href="https://xerodirt.com/contact/"
            style={{ color: "#168575", textDecoration: "underline" }}
          >
            xerodirt.com/contact
          </a>
          {p.contactAfter}
        </p>
      </div>

      <p style={{ color: "#71817b", marginTop: 30, fontSize: 13 }}>
        {p.draftNote}
      </p>
    </article>
  );
}
