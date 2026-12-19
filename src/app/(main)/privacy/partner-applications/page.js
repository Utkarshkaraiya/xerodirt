import PartnerShell from "@/components/partner/PartnerShell";
import PartnerPrivacyClient from "@/components/partner/PartnerPrivacyClient";

export const metadata = {
  title: "Recruitment Privacy Notice | XeroDirt",
  description:
    "How XeroDirt uses information submitted through recruitment applications.",
};

export default function RecruitmentPrivacyPage() {
  return (
    <PartnerShell showBackLink>
      <PartnerPrivacyClient />
    </PartnerShell>
  );
}
