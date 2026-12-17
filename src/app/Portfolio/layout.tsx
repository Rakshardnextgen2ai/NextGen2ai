import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Browse NextGen2AI's delivered CRM applications, mobile apps, AI Core systems, robotics interfaces, and web platforms.",
  alternates: { canonical: "/Portfolio" },
  openGraph: {
    title: "Portfolio | NextGen2AI",
    description:
      "See real-world AI, web, mobile, and UI/UX projects built by NextGen2AI.",
    url: "/Portfolio",
  },
};

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return children;
}
