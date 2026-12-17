import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { EnquiryPopup } from "@/components/ui/EnquiryPopup";
import { FloatingContact } from "@/components/ui/FloatingContact";
import { BlogHubClient } from "@/components/blog/BlogHubClient";
import { blogPosts } from "@/data/blog";

export const metadata: Metadata = {
  title: "AI Insights & Engineering Blog",
  description:
    "Explore NextGen2AI guides on AI workflow automation, enterprise cybersecurity, Next.js SaaS architecture, and computer vision in industry.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "AI Insights & Engineering Blog | NextGen2AI",
    description:
      "Practical guides on AI automation, enterprise security, and scalable digital products from the NextGen2AI team.",
    url: "/blog",
    type: "website",
  },
};

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <EnquiryPopup autoOpen={false} />
      <FloatingContact />
      <BlogHubClient posts={blogPosts} />
      <Footer />
    </>
  );
}
