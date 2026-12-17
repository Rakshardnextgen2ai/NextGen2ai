import type { NextRequest } from "next/server";

export type DemoWorkflow = "lead-routing" | "support-triage" | "crm-enrichment";

export interface DemoAnalysisResult {
  workflow: DemoWorkflow;
  intent: string;
  priority: "High" | "Medium" | "Standard";
  sentiment: "Positive" | "Urgent" | "Neutral";
  assignedTeam: string;
  extractedTags: string[];
  connectedChannels: string[];
  suggestedReply: string;
  confidence: number;
  provider: "gemini" | "openai" | "local";
}

const VALID_WORKFLOWS = new Set<DemoWorkflow>([
  "lead-routing",
  "support-triage",
  "crm-enrichment",
]);

function analyzeLocally(workflow: DemoWorkflow, message: string): Omit<DemoAnalysisResult, "provider"> {
  const lower = message.toLowerCase();

  const tags: string[] = [];
  if (/(health|clinic|patient|hospital|medical|hipaa)/.test(lower)) tags.push("Healthcare");
  if (/(retail|shop|store|ecommerce|e-commerce|catalog|order)/.test(lower)) tags.push("Retail & E-Commerce");
  if (/(manufactur|factory|iot|supply|quality|vision|warehouse)/.test(lower)) tags.push("Manufacturing & IoT");
  if (/(edu|school|student|learning|course|edtech)/.test(lower)) tags.push("EdTech");
  if (/(whatsapp|crm|hubspot|salesforce|lead|support|chat)/.test(lower)) tags.push("CRM & Omnichannel");
  if (/(web|next|react|site|portal|dashboard)/.test(lower)) tags.push("Web Platform");
  if (/(mobile|android|ios|app)/.test(lower)) tags.push("Mobile App");
  if (/(security|encrypt|threat|audit|soc2|gdpr|compliance)/.test(lower)) tags.push("AI Security");
  if (/(automat|workflow|python|pipeline|manual|report)/.test(lower)) tags.push("Workflow Automation");

  if (tags.length === 0) {
    tags.push("Custom AI", "Digital Transformation", "Cloud Integration");
  }

  const isUrgent = /(urgent|asap|down|broken|immediately|critical|stuck|error|today)/.test(lower);
  const isHighValue = /(enterprise|scale|multiple|team|integration|automate|crm|platform|launch)/.test(lower);

  const priority: DemoAnalysisResult["priority"] =
    isUrgent || isHighValue ? "High" : lower.length > 60 ? "Medium" : "Standard";

  const sentiment: DemoAnalysisResult["sentiment"] = isUrgent
    ? "Urgent"
    : /(love|excited|great|looking forward|interested|help us grow)/.test(lower)
      ? "Positive"
      : "Neutral";

  if (workflow === "support-triage") {
    return {
      workflow,
      intent: isUrgent ? "Priority Incident & SLA Escalation" : "Technical Support & Guidance",
      priority,
      sentiment,
      assignedTeam: isUrgent ? "Tier-2 AI Reliability Engineer" : "Customer Success Desk",
      extractedTags: tags.slice(0, 4),
      connectedChannels: ["Support Inbox", "AI Triage Engine", "Slack Alert", "Ticket Tracker"],
      suggestedReply: isUrgent
        ? "We've flagged this as a high-priority request and routed it directly to our engineering response desk. Expect a live diagnostic update within 15 minutes."
        : "Thanks for reaching out! I've logged your request under our support queue with full context so a specialist can walk you through the next steps right away.",
      confidence: 96,
    };
  }

  if (workflow === "crm-enrichment") {
    return {
      workflow,
      intent: "Omnichannel Contact Enrichment & Sync",
      priority,
      sentiment,
      assignedTeam: "Automated CRM Pipeline + Account Lead",
      extractedTags: tags.slice(0, 4),
      connectedChannels: ["Web & WhatsApp", "Entity Extractor", "Unified CRM", "Follow-up Sequence"],
      suggestedReply:
        "Contact profile enriched with industry context, product interest, and channel history. Ready for personalized outreach from your Bangalore account team.",
      confidence: 95,
    };
  }

  return {
    workflow,
    intent: isHighValue ? "Enterprise Solution Discovery" : "Product & AI Consultation",
    priority,
    sentiment,
    assignedTeam: "Senior Project Manager + AI Architect",
    extractedTags: tags.slice(0, 4),
    connectedChannels: ["Inbound Lead", "AI Intent Classifier", "CRM Deal Card", "Discovery Scheduler"],
    suggestedReply:
      "Thanks for connecting with NextGen2AI! Based on your goals, our AI architecture team has prepared a tailored discovery agenda—let's schedule a quick walkthrough to map out your roadmap.",
    confidence: 97,
  };
}

async function analyzeWithGemini(
  apiKey: string,
  workflow: DemoWorkflow,
  message: string
): Promise<Omit<DemoAnalysisResult, "provider"> | null> {
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const prompt = [
    "You are an AI contact-routing engine for NextGen2AI ('Every Contact Connected by AI.').",
    `Analyze this inbound message for workflow "${workflow}".`,
    "Do NOT include any pricing, rates, or currency amounts in the reply.",
    "Return ONLY valid JSON with keys:",
    '{"intent": string, "priority": "High"|"Medium"|"Standard", "sentiment": "Positive"|"Urgent"|"Neutral", "assignedTeam": string, "extractedTags": string[], "connectedChannels": string[], "suggestedReply": string, "confidence": number}',
    "Keep extractedTags and connectedChannels to 3-4 concise items each, and suggestedReply to 1-2 sentences.",
    `Message: ${message}`,
  ].join("\n");

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 350,
        responseMimeType: "application/json",
      },
    }),
    signal: AbortSignal.timeout(12000),
  });

  if (!res.ok) return null;
  const data = (await res.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) return null;

  const parsed = JSON.parse(rawText) as Partial<Omit<DemoAnalysisResult, "provider" | "workflow">>;
  if (!parsed.intent || !parsed.suggestedReply) return null;

  return {
    workflow,
    intent: String(parsed.intent),
    priority:
      parsed.priority === "High" || parsed.priority === "Medium" || parsed.priority === "Standard"
        ? parsed.priority
        : "Medium",
    sentiment:
      parsed.sentiment === "Positive" || parsed.sentiment === "Urgent" || parsed.sentiment === "Neutral"
        ? parsed.sentiment
        : "Neutral",
    assignedTeam: String(parsed.assignedTeam || "AI Solutions Team"),
    extractedTags: Array.isArray(parsed.extractedTags)
      ? parsed.extractedTags.map(String).slice(0, 4)
      : ["Custom AI"],
    connectedChannels: Array.isArray(parsed.connectedChannels)
      ? parsed.connectedChannels.map(String).slice(0, 4)
      : ["Inbound Contact", "AI Classifier", "CRM Sync", "Smart Reply"],
    suggestedReply: String(parsed.suggestedReply),
    confidence: typeof parsed.confidence === "number" ? Math.min(99, Math.max(80, Math.round(parsed.confidence))) : 95,
  };
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const rawWorkflow = (body as { workflow?: unknown } | null)?.workflow;
  const rawMessage = (body as { message?: unknown } | null)?.message;

  const workflow: DemoWorkflow =
    typeof rawWorkflow === "string" && VALID_WORKFLOWS.has(rawWorkflow as DemoWorkflow)
      ? (rawWorkflow as DemoWorkflow)
      : "lead-routing";

  const message = typeof rawMessage === "string" ? rawMessage.trim().slice(0, 800) : "";
  if (!message) {
    return Response.json({ error: "Please enter a sample message to analyze." }, { status: 400 });
  }

  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  if (geminiKey) {
    try {
      const aiResult = await analyzeWithGemini(geminiKey, workflow, message);
      if (aiResult) {
        return Response.json({ ...aiResult, provider: "gemini" } satisfies DemoAnalysisResult);
      }
    } catch {
      // Fall through to local deterministic analyzer
    }
  }

  const fallback = analyzeLocally(workflow, message);
  return Response.json({ ...fallback, provider: "local" } satisfies DemoAnalysisResult);
}
