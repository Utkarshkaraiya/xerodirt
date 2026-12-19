"use client";

import { useEffect } from "react";
import ApplicationForm from "@/components/partner/ApplicationForm";
import { usePartnerLanguage } from "@/context/PartnerLanguageContext";
import styles from "@/app/(main)/partner/partner.module.css";

export default function PartnerApplyClient() {
  const { t } = usePartnerLanguage();
  const a = t.apply;

  useEffect(() => {
    document.title = t.meta.applyTitle;
  }, [t.meta.applyTitle]);

  return (
    <div className={styles.formPage}>
      <div className={styles.formIntro}>
        <span className={styles.kicker}>{a.kicker}</span>
        <h1>
          {a.titleLine1}
          <br />
          <em>{a.titleLine2}</em>
        </h1>
        <p>{a.intro}</p>
        <div className={styles.formNote}>
          <b>{a.noteTitle}</b>
          <span>{a.noteBody}</span>
        </div>
      </div>
      <ApplicationForm />
    </div>
  );
}
