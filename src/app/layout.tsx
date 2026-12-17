import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://nextgen2ai.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "NextGen2AI | Building the Intelligent Digital Future",
    template: "%s | NextGen2AI",
  },
  description:
    "We design and build AI-powered digital experiences that help ambitious businesses automate, scale and grow.",
  keywords: [
    "NextGen2AI",
    "AI Solutions",
    "Workflow Automation",
    "Web Development",
    "Mobile App Development",
    "Enterprise AI Security",
    "Bangalore",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "NextGen2AI",
    title: "NextGen2AI | Building the Intelligent Digital Future",
    description:
      "Every Contact Connected by AI. Custom AI workflows, web & mobile engineering, and enterprise security.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "NextGen2AI | Building the Intelligent Digital Future",
    description:
      "We help businesses automate, scale, and secure their digital future with AI.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
