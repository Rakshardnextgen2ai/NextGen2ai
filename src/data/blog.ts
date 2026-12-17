import type { StaticImageData } from "next/image";
import EnterpriseWorkflow from "@/assets/EnterpriseWorkflow.png";
import ScalableSaaS from "@/assets/ScalableSaaS.png";
import AISecurity from "@/assets/AISecurity.png";
import Robotics from "@/assets/Robotics.png";

export type BlogCategory =
  | "AI & Automation"
  | "AI Security"
  | "Engineering"
  | "Industries";

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  publishedAt: string;
  readTime: string;
  author: {
    name: string;
    role: string;
  };
  coverImage: StaticImageData;
  tags: string[];
  sections: BlogSection[];
}

export const blogCategories: BlogCategory[] = [
  "AI & Automation",
  "AI Security",
  "Engineering",
  "Industries",
];

export const blogPosts: BlogPost[] = [
  {
    slug: "every-contact-connected-by-ai-omnichannel-crm",
    title: "Every Contact Connected by AI: Unifying Web, WhatsApp, and CRM Workflows",
    excerpt:
      "How modern teams eliminate manual lead handoffs by routing every inbound website, chat, and WhatsApp message through an AI intent and enrichment layer.",
    category: "AI & Automation",
    publishedAt: "2026-11-18",
    readTime: "5 min read",
    author: {
      name: "Vishal B Pandey",
      role: "Senior Project Manager",
    },
    coverImage: EnterpriseWorkflow,
    tags: ["AI Automation", "CRM Integration", "WhatsApp", "Lead Routing"],
    sections: [
      {
        heading: "Why Inbound Leads Slip Through Fragmented Channels",
        paragraphs: [
          "Growing businesses rarely lose opportunities from a lack of demand—they lose them in the gap between channels. A prospect messages on WhatsApp, fills out a quick web form, or asks a technical question in live chat, and each touchpoint lands in a separate inbox.",
          "By connecting every channel to a shared AI classification layer, teams can identify intent, urgency, and industry context in seconds instead of relying on manual triage.",
        ],
      },
      {
        heading: "The Four-Stage Connected Contact Pipeline",
        paragraphs: [
          "Across our enterprise workflow engagements, the highest-ROI architecture breaks inbound automation into four deterministic stages:",
        ],
        bullets: [
          "Channel Ingestion: Normalize payloads from website forms, chat widgets, email, and WhatsApp into one schema.",
          "Intent & Entity Extraction: Classify whether the contact needs discovery, technical support, or account follow-up while tagging industry and stack requirements.",
          "CRM Sync & Owner Routing: Create or enrich the CRM deal card automatically and route high-priority inquiries to the right specialist.",
          "Human-in-the-Loop Drafts: Generate an accurate first-response draft grounded in approved company documentation.",
        ],
      },
      {
        heading: "Measuring Operational Impact",
        paragraphs: [
          "Teams adopting automated contact pipelines typically cut manual triage work by up to 60% while keeping response times under a minute—turning every customer touchpoint into structured, actionable data.",
        ],
      },
    ],
  },
  {
    slug: "securing-enterprise-ai-soc2-gdpr-architecture",
    title: "Designing Secure-by-Default Enterprise AI Systems for Regulated Teams",
    excerpt:
      "Practical patterns for encryption, role-based access control, PII redaction, and continuous threat monitoring when deploying AI in production.",
    category: "AI Security",
    publishedAt: "2026-11-09",
    readTime: "6 min read",
    author: {
      name: "Kumar Abhishek",
      role: "Software Developer",
    },
    coverImage: AISecurity,
    tags: ["Cybersecurity", "SOC2", "GDPR", "Enterprise AI"],
    sections: [
      {
        heading: "Security Starts Before the First Prompt",
        paragraphs: [
          "Enterprise AI initiatives stall when security is treated as an afterthought. Handling sensitive customer, healthcare, or financial records requires strict boundaries between user permissions and model context.",
          "At NextGen2AI, every intelligent system starts with least-privilege access control and clean data isolation.",
        ],
      },
      {
        heading: "Core Safeguards for Production AI",
        paragraphs: [
          "Before shipping an AI assistant or automated pipeline to production, we verify five foundational controls:",
        ],
        bullets: [
          "Zero-Secret Client Boundaries: Keep all model API keys, webhooks, and vector credentials strictly inside server-side route handlers.",
          "Input Sanitization & Rate Limits: Bound history length, validate message schemas, and guard against prompt abuse.",
          "Role-Based Context Retrieval: Ensure users only query records they are authorized to access.",
          "Auditability & Anomaly Detection: Log structured telemetry and monitor unusual access patterns in real time.",
        ],
      },
      {
        heading: "Compliance Without Slowing Delivery",
        paragraphs: [
          "When encryption, schema validation, and audit trails live in shared middleware, product teams can iterate rapidly on new AI features while remaining aligned with SOC2, GDPR, and HIPAA expectations.",
        ],
      },
    ],
  },
  {
    slug: "scaling-nextjs-saas-with-ai-workflows",
    title: "Architecting High-Traffic Next.js SaaS Platforms with Built-In AI",
    excerpt:
      "How to pair Server Components, lightweight API route handlers, and resilient model fallbacks to keep SaaS apps fast under heavy load.",
    category: "Engineering",
    publishedAt: "2026-10-28",
    readTime: "5 min read",
    author: {
      name: "Riddhi Sirsikar",
      role: "Full Stack Developer",
    },
    coverImage: ScalableSaaS,
    tags: ["Next.js", "SaaS", "TypeScript", "API Architecture"],
    sections: [
      {
        heading: "Keeping the Core UX Instant",
        paragraphs: [
          "Users expect SaaS dashboards to load instantaneously, even when AI features run asynchronously behind the scenes. Combining React Server Components for initial page rendering with targeted client islands keeps JavaScript bundles lean.",
        ],
      },
      {
        heading: "Resilient AI Endpoints Never Break the UI",
        paragraphs: [
          "External LLM APIs can occasionally hit rate limits or network timeouts. Production-grade apps should always include:",
        ],
        bullets: [
          "Strict request timeouts using AbortSignal so slow upstream calls never hang user sessions.",
          "Multi-provider or deterministic local fallbacks so core workflows stay responsive 100% of the time.",
          "Clean JSON schemas for structured UI cards, tags, and routing decisions.",
        ],
      },
      {
        heading: "From Prototype to Scalable Product",
        paragraphs: [
          "Treating AI endpoints like any other typed backend service—complete with validation, caching strategy, and graceful degradation—makes scaling from early users to enterprise traffic predictable.",
        ],
      },
    ],
  },
  {
    slug: "computer-vision-and-iot-in-modern-manufacturing",
    title: "Computer Vision & IoT: Automating Quality Control on the Factory Floor",
    excerpt:
      "How manufacturers combine edge cameras, Python ML pipelines, and real-time dashboards to catch defects earlier and optimize supply chains.",
    category: "Industries",
    publishedAt: "2026-10-14",
    readTime: "4 min read",
    author: {
      name: "Kavin Kumar N",
      role: "Data Analyst",
    },
    coverImage: Robotics,
    tags: ["Manufacturing", "Computer Vision", "IoT", "Python"],
    sections: [
      {
        heading: "Moving Beyond Manual Spot Checks",
        paragraphs: [
          "Traditional manual inspection catches only a fraction of surface or assembly defects—and often after downstream packaging has already wasted time and materials.",
          "Pairing high-speed line cameras with lightweight computer vision models enables continuous, 100% inspection without slowing throughput.",
        ],
      },
      {
        heading: "Connecting Telemetry to Actionable Dashboards",
        paragraphs: [
          "Vision models deliver maximum value when paired with IoT sensor streams and clear operator dashboards:",
        ],
        bullets: [
          "Automated defect tagging with frame-level timestamps and confidence scores.",
          "Shift-level trend analytics to surface recurring calibration issues early.",
          "Instant alerts routed to floor supervisors when error thresholds spike.",
        ],
      },
      {
        heading: "Start With One High-Impact Line",
        paragraphs: [
          "Rather than overhauling an entire plant at once, successful teams pilot computer vision on a single bottleneck station, validate accuracy against historical inspection logs, and scale across facilities.",
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
