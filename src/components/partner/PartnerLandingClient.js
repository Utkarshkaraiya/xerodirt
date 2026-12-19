"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePartnerLanguage } from "@/context/PartnerLanguageContext";
import styles from "@/app/(main)/partner/partner.module.css";

export default function PartnerLandingClient() {
  const { t } = usePartnerLanguage();
  const l = t.landing;

  useEffect(() => {
    document.title = t.meta.landingTitle;
  }, [t.meta.landingTitle]);

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.eyebrow}>
            <span /> {l.eyebrow}
          </div>
          <h1>
            {l.heroTitleLine1}
            <br />
            <em>{l.heroTitleLine2}</em>
          </h1>
          <p>{l.heroBody}</p>
          <div className={styles.heroActions}>
            <Link href="/partner/apply/" className={styles.primaryButton}>
              {l.applyCta} <span>↗</span>
            </Link>
            <a href="#opportunities" className={styles.textButton}>
              {l.exploreCta}
            </a>
          </div>
          <div className={styles.heroFoot}>
            <span>{l.heroFootLeft}</span>
            <span>{l.heroFootRight}</span>
          </div>
        </div>
        <div className={styles.heroVisual} aria-label={l.visualAria}>
          <div className={styles.visualOrb} />
          <div className={styles.visualCard}>
            <span className={styles.visualTag}>{l.visualTag}</span>
            <div className={styles.visualBig}>
              {l.visualBigLine1}
              <br />
              {l.visualBigLine2}
            </div>
            <span className={styles.visualSmall}>{l.visualSmall}</span>
          </div>
          <div className={styles.visualStamp}>
            {l.visualStampLine1}
            <br />
            {l.visualStampLine2} <b>✳</b>
          </div>
        </div>
      </section>

      <section className={styles.trustStrip}>
        {l.trust.map((item) => (
          <div key={item.title}>
            <b>{item.title}</b>
            <span>{item.desc}</span>
          </div>
        ))}
      </section>

      <section className={styles.section} id="opportunities">
        <div className={styles.sectionHeading}>
          <div>
            <span className={styles.kicker}>{l.rolesKicker}</span>
            <h2>
              {l.rolesHeadingLine1}
              <br />
              <em>{l.rolesHeadingLine2}</em>
            </h2>
          </div>
          <p>{l.rolesDesc}</p>
        </div>
        <div className={styles.roleGrid}>
          {l.roles.map((role, i) => (
            <article className={styles.roleCard} key={i}>
              <div className={styles.roleTop}>
                <span>0{i + 1}</span>
                <span>{role.type}</span>
              </div>
              <h3>{role.title}</h3>
              <p>{role.detail}</p>
              <Link href="/partner/apply/">
                {l.applyForRole} <span>↗</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.citySection}>
        <div>
          <span className={styles.kicker}>{l.citiesKicker}</span>
          <h2>
            {l.citiesHeadingLine1}
            <br />
            <em>{l.citiesHeadingLine2}</em>
          </h2>
        </div>
        <div className={styles.cityList}>
          {l.cities.map((city) => (
            <span key={city}>{city}</span>
          ))}
        </div>
      </section>

      <section className={styles.stepsSection}>
        <span className={styles.kicker}>{l.stepsKicker}</span>
        <h2>
          {l.stepsHeadingLine1}
          <br />
          <em>{l.stepsHeadingLine2}</em>
        </h2>
        <div className={styles.stepsGrid}>
          {l.steps.map((step) => (
            <div key={step.no}>
              <b>{step.no}</b>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.cta}>
        <div>
          <span className={styles.kicker}>{l.ctaKicker}</span>
          <h2>
            {l.ctaHeadingLine1}
            <br />
            <em>{l.ctaHeadingLine2}</em>
          </h2>
        </div>
        <Link href="/partner/apply/" className={styles.primaryButton}>
          {l.ctaButton} <span>↗</span>
        </Link>
      </section>
      <p className={styles.legalNote}>{l.legalNote}</p>
    </div>
  );
}
