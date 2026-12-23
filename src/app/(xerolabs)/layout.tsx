import type { Metadata } from "next";
import "./xerolabs.css";

export const metadata: Metadata = {
  title: "XeroLab AI — Customer ka reply 24 ghante, bina staff ke | Free Demo",
  description:
    "AI Chatbot + WhatsApp Automation. Instant replies, booking, lead capture — 24/7. Free demo book karo.",
  icons: {
    icon: "/xerodirt-favicon.ico",
  },
};

export default function XeroLabsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi">
      <body>{children}</body>
    </html>
  );
}
