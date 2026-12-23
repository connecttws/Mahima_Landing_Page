import type { Metadata } from "next";
import { Inter, Great_Vibes } from "next/font/google";
import { ConsultationProvider } from "@/components/ConsultationModal";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const signatureFont = Great_Vibes({
  weight: "400",
  variable: "--font-signature",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mahima Setia | ROOTED – The Metabolic Reset Method",
  description:
    "A doctor-guided and nutritionist-led Metabolic Reset Method designed to address insulin resistance, metabolic stress, digestion, sleep, and lifestyle factors affecting your blood sugar — works towards diabetes reversal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${signatureFont.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <ConsultationProvider>{children}</ConsultationProvider>
      </body>
    </html>
  );
}
