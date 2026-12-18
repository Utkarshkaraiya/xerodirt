import Link from "next/link";
import styles from "./partner.module.css";

export const metadata = {
  title: "Work With XeroDirt | Partner & Careers Registration",
  description: "Apply to join XeroDirt as a cleaning professional, technician, supervisor or office team member.",
};

const roles = [
  { title: "Cleaning & Housekeeping", type: "Field team", detail: "Help customers enjoy cleaner, healthier homes." },
  { title: "Deep Cleaning Technician", type: "Field team", detail: "Deliver specialist kitchen, bathroom, sofa and carpet cleaning." },
  { title: "Team Supervisor", type: "Field team", detail: "Coordinate teams and maintain service quality." },
  { title: "Sales & Business Development", type: "Office team", detail: "Build customer relationships and grow local operations." },
  { title: "Customer Support", type: "Office team", detail: "Help customers with bookings and service questions." },
  { title: "City Operations", type: "Office team", detail: "Support day-to-day operations across our service cities." },
];

export default function PartnerPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.eyebrow}><span /> XERODIRT CAREERS & PARTNER NETWORK</div>
          <h1>Good work.<br /><em>Cleaner beginnings.</em></h1>
          <p>Build your future with a team that makes everyday spaces better. Whether you work in the field or behind the scenes, there could be a place for you at XeroDirt.</p>
          <div className={styles.heroActions}>
            <Link href="/partner/apply/" className={styles.primaryButton}>Apply to join <span>↗</span></Link>
            <a href="#opportunities" className={styles.textButton}>Explore opportunities ↓</a>
          </div>
          <div className={styles.heroFoot}><span>01 / OPPORTUNITIES</span><span>Multiple cities · Field & office roles</span></div>
        </div>
        <div className={styles.heroVisual} aria-label="XeroDirt team member at work">
          <div className={styles.visualOrb} />
          <div className={styles.visualCard}><span className={styles.visualTag}>THE XERODIRT TEAM</span><div className={styles.visualBig}>Make<br />an impact.</div><span className={styles.visualSmall}>Professional service starts with great people.</span></div>
          <div className={styles.visualStamp}>PEOPLE<br />FIRST <b>✳</b></div>
        </div>
      </section>

      <section className={styles.trustStrip}>
        <div><b>FIELD</b><span>On-ground service roles</span></div><div><b>OFFICE</b><span>Business & support roles</span></div><div><b>GROWTH</b><span>Learn, contribute, progress</span></div><div><b>LOCATIONS</b><span>Opportunities across cities</span></div>
      </section>

      <section className={styles.section} id="opportunities">
        <div className={styles.sectionHeading}><div><span className={styles.kicker}>FIND YOUR PLACE</span><h2>Different skills.<br /><em>One team.</em></h2></div><p>Tell us what you’re good at. We’re building teams across field operations, customer experience and business growth.</p></div>
        <div className={styles.roleGrid}>{roles.map((role, i) => <article className={styles.roleCard} key={role.title}><div className={styles.roleTop}><span>0{i + 1}</span><span>{role.type}</span></div><h3>{role.title}</h3><p>{role.detail}</p><Link href="/partner/apply/">Apply for this role <span>↗</span></Link></article>)}</div>
      </section>

      <section className={styles.citySection}><div><span className={styles.kicker}>GROWING ACROSS INDIA</span><h2>Closer to the<br /><em>communities we serve.</em></h2></div><div className={styles.cityList}><span>Pune</span><span>Bengaluru</span><span>Mumbai</span><span>Hyderabad</span><span>More cities as we grow</span></div></section>

      <section className={styles.stepsSection}><span className={styles.kicker}>THE PROCESS</span><h2>Four steps to get<br /><em>started.</em></h2><div className={styles.stepsGrid}><div><b>01</b><h3>Apply online</h3><p>Share your details and the role you’re interested in.</p></div><div><b>02</b><h3>Our team reviews</h3><p>We review your application and contact shortlisted candidates.</p></div><div><b>03</b><h3>Meet the team</h3><p>Discuss the role, expectations, availability and next steps.</p></div><div><b>04</b><h3>Get onboarded</h3><p>Complete any required checks and role-specific training.</p></div></div></section>

      <section className={styles.cta}><div><span className={styles.kicker}>YOUR NEXT STEP STARTS HERE</span><h2>Ready to work<br /><em>with XeroDirt?</em></h2></div><Link href="/partner/apply/" className={styles.primaryButton}>Start your application <span>↗</span></Link></section>
      <p className={styles.legalNote}>Submitting an application does not guarantee employment or a partnership. We will use your information to assess your application in accordance with our recruitment privacy notice.</p>
    </div>
  );
}
