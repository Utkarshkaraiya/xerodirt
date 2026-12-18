import Link from "next/link";
import styles from "../partner.module.css";
export const metadata = { title: "Application received | XeroDirt", robots: { index: false, follow: false } };
export default function SuccessPage({ searchParams }) {
  const application = typeof searchParams?.application === "string" ? searchParams.application : "";
  return <div className={styles.successPage}><div className={styles.successIcon}>✓</div><span className={styles.kicker}>APPLICATION RECEIVED</span><h1>Thanks for<br /><em>stepping forward.</em></h1><p>Your application has been submitted to the XeroDirt recruitment team. If your profile matches an opening, our team will contact you.</p>{application && <div className={styles.reference}><span>YOUR APPLICATION REFERENCE</span><b>{application}</b></div>}<Link className={styles.primaryButton} href="/partner/">Back to XeroDirt <span>↗</span></Link></div>;
}
