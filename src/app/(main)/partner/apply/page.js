import ApplicationForm from "@/components/partner/ApplicationForm";
import styles from "../partner.module.css";
export const metadata = { title: "Apply to XeroDirt | Partner Registration", description: "Submit your application to join XeroDirt.", robots: { index: false, follow: false } };
export default function ApplyPage() {
  return <div className={styles.formPage}><div className={styles.formIntro}><span className={styles.kicker}>XERODIRT · APPLICATION FORM</span><h1>Let’s get to<br /><em>know you.</em></h1><p>Complete the form below. It usually takes around 5–8 minutes. You can apply for field or office opportunities across our operating cities.</p><div className={styles.formNote}> <b>Before you begin</b><span>Keep your contact details and any relevant documents ready. Aadhaar and PAN uploads are optional at the application stage.</span></div></div><ApplicationForm /></div>;
}
