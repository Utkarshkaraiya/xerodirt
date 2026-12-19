import PartnerApplyClient from "@/components/partner/PartnerApplyClient";

export const metadata = {
  title: "Apply to XeroDirt | Partner Registration",
  description: "Submit your application to join XeroDirt.",
  robots: { index: false, follow: false },
};

export default function ApplyPage() {
  return <PartnerApplyClient />;
}
