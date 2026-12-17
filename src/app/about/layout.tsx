import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the Bangalore-based NextGen2AI engineering, design, and data analytics team building ethical, scalable, and secure AI systems.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Us | NextGen2AI",
    description:
      "Learn about NextGen2AI's mission, expertise, and the team shaping AI-driven innovation.",
    url: "/about",
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
