"use client";

import { PartnerLanguageProvider, usePartnerLanguage } from "@/context/PartnerLanguageContext";
import PartnerLanguageBar from "@/components/partner/PartnerLanguageBar";
import styles from "@/app/(main)/partner/partner.module.css";

function PartnerShellInner({ children, showBackLink = false }) {
  const { language, isIndic } = usePartnerLanguage();
  return (
    <div
      className={isIndic ? styles.langIndic : undefined}
      data-lang={language}
    >
      <PartnerLanguageBar showBackLink={showBackLink} />
      {children}
    </div>
  );
}

export default function PartnerShell({ children, showBackLink = false }) {
  return (
    <PartnerLanguageProvider>
      <PartnerShellInner showBackLink={showBackLink}>
        {children}
      </PartnerShellInner>
    </PartnerLanguageProvider>
  );
}
