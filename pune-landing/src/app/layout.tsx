import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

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
  openGraph: {
    title: "XeroDirt Pune | Professional Home Cleaning Services",
    description:
      "Pune, don't let dust become your permanent roommate. Book trusted home cleaning online with transparent pricing.",
    type: "website",
    locale: "en_IN",
    siteName: "XeroDirt",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#F8F7F1] text-[#202520] antialiased selection:bg-[#C7E86B] selection:text-[#174C38]">
        {children}
      </body>
    </html>
  );
}
