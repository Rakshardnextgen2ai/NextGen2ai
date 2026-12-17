import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore NextGen2AI services: AI & ML integration, web & mobile app development, Python automation, UI/UX design, cloud solutions, and data protection.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services | NextGen2AI",
    description:
      "End-to-end AI, web, mobile, Python, and cybersecurity solutions tailored to your business.",
    url: "/services",
  },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
