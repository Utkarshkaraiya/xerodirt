import type { Metadata } from "next";
import LandingShell from "@/pune/components/LandingShell";

export const metadata: Metadata = {
  title: "Payment Status | XeroDirt",
  description: "Verifying your XeroDirt PhonePe payment status.",
  robots: { index: false, follow: false },
  icons: {
    icon: "/xerodirt-favicon.ico",
  },
};

export default function PaymentLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <LandingShell>{children}</LandingShell>;
}
