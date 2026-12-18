import type { Metadata } from "next";
import LandingShell from "@/pune/components/LandingShell";

export const metadata: Metadata = {
  title: "XeroDirt Bangalore | Professional Home, Bathroom & Kitchen Cleaning",
  description:
    "Professional cleaning. Trusted people. Honest prices. Book trained, background-verified home cleaning experts in Bangalore—flat deep cleaning, bathroom, kitchen, and recurring plans.",
  keywords: [
    "XeroDirt",
    "home cleaning Bangalore",
    "bathroom cleaning Bangalore",
    "kitchen deep cleaning Bangalore",
    "flat cleaning Whitefield Indiranagar Koramangala HSR Layout",
  ],
  icons: {
    icon: "/xerodirt-favicon.ico",
  },
  openGraph: {
    title: "XeroDirt Bangalore | Professional Home Cleaning Services",
    description:
      "Bangalore, reclaim your weekends from dust & grime. Book trusted home cleaning online with transparent pricing.",
    type: "website",
    locale: "en_IN",
    siteName: "XeroDirt",
  },
};

export default function BangaloreLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <LandingShell>{children}</LandingShell>;
}
