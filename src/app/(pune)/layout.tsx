import type { Metadata } from "next";
import LandingShell from "@/pune/components/LandingShell";

export const metadata: Metadata = {
  title: "XeroDirt Pune | Professional Home, Bathroom & Kitchen Cleaning",
  description:
    "Professional cleaning. Trusted people. Honest prices. Book trained, background-verified home cleaning experts in Pune—flat deep cleaning, bathroom, kitchen, and recurring plans.",
  keywords: [
    "XeroDirt",
    "home cleaning Pune",
    "bathroom cleaning Pune",
    "kitchen deep cleaning Pune",
    "flat cleaning Baner Wakad Hinjewadi Kharadi",
  ],
  icons: {
    icon: "/xerodirt-favicon.ico",
  },
  openGraph: {
    title: "XeroDirt Pune | Professional Home Cleaning Services",
    description:
      "Pune & Bangalore, Life's Too Short for a Messy Home. Book trusted home cleaning online with transparent pricing.",
    type: "website",
    locale: "en_IN",
    siteName: "XeroDirt",
  },
};

export default function PuneLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <LandingShell>{children}</LandingShell>;
}
