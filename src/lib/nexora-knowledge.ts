import { servicesData } from "@/data/services";
import { projectsData } from "@/data/projects";
import { industriesData } from "@/data/industries";
import { faqData } from "@/data/faq";
import { teamData } from "@/data/team";

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface ChatResponsePayload {
  reply: string;
  provider: "gemini" | "openai" | "local";
  suggestions?: string[];
  showEnquiryAction?: boolean;
}

const CONTACT_INFO = {
  phone: "+91-9538431415",
  email: "office@nextgen2ai.com",
  location: "Bangalore, India",
  hours: "Mon - Sat: 6:00 AM - 10:00 PM",
};

/**
 * Generates the grounded system prompt for Nexora AI using live site data.
 */
export function buildNexoraSystemPrompt(): string {
  const servicesList = servicesData
    .map(
      (cat) =>
        `${cat.title}: ${cat.services.map((s) => `${s.title} (${s.description})`).join("; ")}`
    )
    .join("\n");

  const projectsList = projectsData
    .map(
      (p) =>
        `${p.title} [${p.category}]: ${p.description} Tech: ${p.technology.join(", ")}. Result: ${p.businessResult}.`
    )
    .join("\n");

  const industriesList = industriesData
    .map((ind) => `${ind.title}: ${ind.description}`)
    .join("\n");

  const teamList = teamData
    .map((m) => `${m.name.trim()} (${m.role})`)
    .join(", ");

  const faqList = faqData
    .map((f) => `Q: ${f.question} A: ${f.answer}`)
    .join("\n");

  return [
    "You are Nexora AI, the helpful, concise virtual assistant for NextGen2AI (tagline: 'Every Contact Connected by AI.').",
    "Answer visitor questions clearly, warmly, and accurately using ONLY the company facts below. Never invent prices, fake team names, or unverified claims.",
    "Do NOT share, quote, or discuss pricing, plan rates, or cost figures. If asked about pricing, cost, or budget, politely explain that pricing is tailored to project scope and invite the visitor to open the enquiry form or contact our team directly.",
    "Keep responses concise (2-4 sentences or short bullet points) and end with a helpful next step when relevant (like viewing Services, Portfolio, or booking a consultation).",
    "",
    "COMPANY CONTACT & HOURS:",
    `- Phone / WhatsApp: ${CONTACT_INFO.phone}`,
    `- Email: ${CONTACT_INFO.email}`,
    `- Location: ${CONTACT_INFO.location}`,
    `- Working Hours: ${CONTACT_INFO.hours}`,
    "",
    "SERVICES:",
    servicesList,
    "",
    "CASE STUDIES & PORTFOLIO:",
    projectsList,
    "",
    "INDUSTRIES SERVED:",
    industriesList,
    "",
    "TEAM:",
    teamList,
    "",
    "FAQS:",
    faqList,
  ].join("\n");
}

/**
 * Grounded local fallback responder when no external LLM API key is configured
 * or when an upstream LLM provider is unavailable.
 */
export function getLocalNexoraReply(userMessage: string): Omit<ChatResponsePayload, "provider"> {
  const text = userMessage.toLowerCase().trim();

  if (/\b(hi|hello|hey|good morning|good afternoon|good evening|nexora)\b/.test(text)) {
    return {
      reply:
        "Hello! I'm Nexora AI, your NextGen2AI assistant. I can help you explore our AI & development services, case studies, industries we serve, or connect you with our team in Bangalore.",
      suggestions: ["What services do you offer?", "View case studies", "Industries we serve"],
    };
  }

  if (/(price|pricing|cost|plan|plans|yearly|monthly|basic|standard|advanced|mighty|quote|budget)/.test(text)) {
    return {
      reply:
        "We tailor our engagement and pricing to each project's scope, features, and timeline rather than sharing fixed quotes here. Please open our quick enquiry form or reach out to our team at +91-9538431415 / office@nextgen2ai.com to discuss your requirements.",
      suggestions: ["Book a consultation", "What services do you offer?", "Contact details"],
      showEnquiryAction: true,
    };
  }

  if (/(service|offer|build|develop|web|mobile|app|python|cloud|ui|ux|design|frontend)/.test(text)) {
    return {
      reply:
        "NextGen2AI provides end-to-end AI & Digital solutions across two core tracks:\n• AI & Development: Web Development, Mobile Development (Android & iOS with AI), UI/UX Design, and Frontend Works.\n• Cloud & Security: Python Apps for automation/analytics, Data Protection, Fully Responsive sites, and dynamic AI Web Apps.",
      suggestions: ["Which industries do you serve?", "View case studies", "Start a project"],
    };
  }

  if (/(security|secure|privacy|compliance|soc2|gdpr|hipaa|protect)/.test(text)) {
    return {
      reply:
        "Security is built into our foundational architecture—covering enterprise-grade encryption, role-based access control, AI threat monitoring, and compliance with standards like SOC2, GDPR, and HIPAA where applicable.",
      suggestions: ["View AI Security case study", "Start a project"],
    };
  }

  if (/(case study|case studies|portfolio|project|projects|work|results|crm|saas)/.test(text)) {
    return {
      reply:
        "Our recent work includes:\n• Enterprise Workflow Automation (Python, TensorFlow, React, AWS) — 60% reduction in manual operations.\n• Scalable SaaS Platform (Next.js, Node.js, PostgreSQL, OpenAI) — high-traffic & secure.\n• AI Security Monitoring (Python, Google Cloud, PyTorch) — enterprise threat detection.\nWe've also delivered CRM apps, Android apps, and robotics UI platforms.",
      suggestions: ["What industries do you serve?", "Start a project", "Contact & location"],
    };
  }

  if (/(industry|industries|healthcare|manufacturing|retail|ecommerce|e-commerce|education|edtech)/.test(text)) {
    return {
      reply:
        "We build tailored AI solutions for Healthcare (predictive diagnostics & secure data), Manufacturing (computer vision, IoT & supply chain optimization), Retail & E-Commerce (personalization & forecasting), and Education/EdTech (adaptive learning).",
      suggestions: ["View case studies", "Book a consultation"],
    };
  }

  if (/(team|who are you|people|developer|manager|analyst|staff|founder)/.test(text)) {
    return {
      reply:
        "Our Bangalore-based team brings together project leadership, full-stack engineers, and data analysts—including Vishal B Pandey (Senior Project Manager), Kumar Abhishek (Software Developer), Riddhi Sirsikar & Jeevan C (Full Stack Developers), and Data Analysts Kavin Kumar N, Vijay, Suchithra cl, and Swathi NV.",
      suggestions: ["Contact & location", "Start a project"],
    };
  }

  if (/(start|book|consult|hire|enquiry|enquire|demo|meeting|call back|talk)/.test(text)) {
    return {
      reply:
        "We start every project with a discovery session to map your business goals, architecture, and roadmap. You can open our quick enquiry form right now or reach us directly at +91-9538431415 / office@nextgen2ai.com.",
      suggestions: ["What services do you offer?", "Contact & location"],
      showEnquiryAction: true,
    };
  }

  if (/(contact|phone|call|email|mail|whatsapp|location|address|office|where|hours|time|bangalore)/.test(text)) {
    return {
      reply:
        `You can reach our ${CONTACT_INFO.location} team:\n• Phone / WhatsApp: ${CONTACT_INFO.phone}\n• Email: ${CONTACT_INFO.email}\n• Hours: ${CONTACT_INFO.hours}`,
      suggestions: ["Book a consultation", "What services do you offer?"],
      showEnquiryAction: true,
    };
  }

  if (/\b(ai|artificial intelligence|ml|machine learning|automation|chatbot|llm)\b/.test(text)) {
    return {
      reply:
        "Every AI solution we build is customized to your workflows and data infrastructure—from intelligent automation and Python analytics apps to AI-integrated web/mobile products and threat detection.",
      suggestions: ["View case studies", "How secure are your solutions?", "Book a consultation"],
    };
  }

  return {
    reply:
      "Thanks for reaching out! I can help with NextGen2AI's AI & web/mobile services, case studies, industries we serve, or connecting you with our team at +91-9538431415 / office@nextgen2ai.com.",
    suggestions: ["What services do you offer?", "View case studies", "Book a consultation"],
    showEnquiryAction: true,
  };
}
