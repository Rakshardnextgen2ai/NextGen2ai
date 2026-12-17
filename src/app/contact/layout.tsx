import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with NextGen2AI in Bangalore via form, phone (+91-9538431415), or email (office@nextgen2ai.com). We respond within 24 hours.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Us | NextGen2AI",
    description:
      "Start a conversation with NextGen2AI's AI and digital engineering team in Bangalore.",
    url: "/contact",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
