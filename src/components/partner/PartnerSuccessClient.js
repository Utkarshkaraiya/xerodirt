"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePartnerLanguage } from "@/context/PartnerLanguageContext";
import styles from "@/app/(main)/partner/partner.module.css";

export default function PartnerSuccessClient({ application }) {
  const { t } = usePartnerLanguage();
  const s = t.success;

  useEffect(() => {
    document.title = t.meta.successTitle;
  }, [t.meta.successTitle]);

  return (
    <div className={styles.successPage}>
      <div className={styles.successIcon}>✓</div>
      <span className={styles.kicker}>{s.kicker}</span>
      <h1>
        {s.titleLine1}
        <br />
        <em>{s.titleLine2}</em>
      </h1>
      <p>{s.body}</p>
      {application && (
        <div className={styles.reference}>
          <span>{s.referenceLabel}</span>
          <b>{application}</b>
        </div>
      )}
      <Link className={styles.primaryButton} href="/partner/">
        {s.backButton} <span>↗</span>
      </Link>
    </div>
  );
}
