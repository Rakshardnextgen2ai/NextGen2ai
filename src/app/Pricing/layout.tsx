import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Compare NextGen2AI monthly and yearly engagement plans for responsive design, web development, application development, and unlimited support.",
  alternates: { canonical: "/Pricing" },
  openGraph: {
    title: "Pricing | NextGen2AI",
    description:
      "Flexible monthly and yearly plans for web and AI-powered application development.",
    url: "/Pricing",
  },
};

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
