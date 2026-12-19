import PartnerSuccessClient from "@/components/partner/PartnerSuccessClient";

export const metadata = {
  title: "Application received | XeroDirt",
  robots: { index: false, follow: false },
};

export default function SuccessPage({ searchParams }) {
  const application =
    typeof searchParams?.application === "string"
      ? searchParams.application
      : "";
  return <PartnerSuccessClient application={application} />;
}
