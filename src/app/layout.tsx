import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { QuickInquiryPopup } from "@/components/QuickInquiryPopup";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: {
    default: "PHOENIX EDUCATION | Medical Admission Counselling in Karad",
    template: "%s | PHOENIX EDUCATION",
  },
  description:
    "Trusted MBBS admission consultant in Maharashtra for NEET counselling, medical admission in India, and MBBS in Russia guidance.",
  keywords: [
    "medical admission counselling in Karad",
    "MBBS admission consultant in Maharashtra",
    "NEET counselling guidance",
    "MBBS admission in India",
    "MBBS in Russia consultant",
    "medical education counselling",
  ],
  metadataBase: new URL("https://phoenixeducation.example"),
  openGraph: {
    title: "PHOENIX EDUCATION",
    description: siteConfig.tagline,
    images: ["/images/phoenix-counselling-hero.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="site-main">{children}</main>
        <Footer />
        <WhatsAppButton />
        <QuickInquiryPopup />
      </body>
    </html>
  );
}
