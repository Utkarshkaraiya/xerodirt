"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, Globe } from "lucide-react";
import { PARTNER_LANGUAGES } from "@/data/partnerTranslations";
import { usePartnerLanguage } from "@/context/PartnerLanguageContext";
import styles from "@/app/(main)/partner/partner.module.css";

export default function PartnerLanguageBar({ showBackLink = false }) {
  const { language, setLanguage, t, isIndic } = usePartnerLanguage();
  const pathname = usePathname();
  const isSubPage =
    showBackLink ||
    (pathname &&
      pathname !== "/partner" &&
      pathname !== "/partner/" &&
      pathname.startsWith("/partner/"));

  return (
    <div
      className={`${styles.langBar} ${isIndic ? styles.langIndic : ""}`}
      data-lang={language}
    >
      <div className={styles.langBarInner}>
        {isSubPage ? (
          <Link href="/partner/" className={styles.langBackLink}>
            <ArrowLeft className={styles.langBackIcon} aria-hidden="true" />
            <span>{t.switcher.backToPartner}</span>
          </Link>
        ) : (
          <span className={styles.langSpacer} aria-hidden="true" />
        )}

        <div
          className={styles.langSwitcher}
          role="group"
          aria-label={t.switcher.ariaLabel}
        >
          <span className={styles.langIconWrap} aria-hidden="true">
            <Globe className={styles.langGlobe} />
            <span className={styles.langLabelText}>{t.switcher.label}</span>
          </span>

          <div className={styles.langPills}>
            {PARTNER_LANGUAGES.map((item) => {
              const active = language === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  lang={item.htmlLang}
                  aria-pressed={active}
                  onClick={() => setLanguage(item.code)}
                  className={`${styles.langPill} ${
                    active ? styles.langPillActive : ""
                  }`}
                >
                  {item.nativeLabel}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
