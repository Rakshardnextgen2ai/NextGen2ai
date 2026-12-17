import type { NextRequest } from "next/server";
import {
  buildNexoraSystemPrompt,
  getLocalNexoraReply,
  type ChatMessage,
  type ChatResponsePayload,
} from "@/lib/nexora-knowledge";

const MAX_HISTORY = 12;
const MAX_MESSAGE_LENGTH = 1000;

function sanitizeMessages(raw: unknown): ChatMessage[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (m): m is { role: unknown; content: unknown } =>
        Boolean(m && typeof m === "object")
    )
    .filter(
      (m) =>
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim().length > 0
    )
    .slice(-MAX_HISTORY)
    .map((m) => ({
      role: m.role as "user" | "assistant",
      content: (m.content as string).trim().slice(0, MAX_MESSAGE_LENGTH),
    }));
}

async function callGemini(
  apiKey: string,
  systemPrompt: string,
  messages: ChatMessage[]
): Promise<string | null> {
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const contents = messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: systemPrompt }],
      },
      contents,
      generationConfig: {
        temperature: 0.5,
        maxOutputTokens: 450,
      },
    }),
    signal: AbortSignal.timeout(15000),
  });

  if (!res.ok) return null;

  const data = (await res.json()) as {
    candidates?: Array<{
      content?: { parts?: Array<{ text?: string }> };
    }>;
  };
  const reply = data?.candidates?.[0]?.content?.parts
    ?.map((p) => p.text ?? "")
    .join("")
    .trim();

  return reply || null;
}

async function callOpenAI(
  apiKey: string,
  systemPrompt: string,
  messages: ChatMessage[]
): Promise<string | null> {
  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
  const baseUrl = (process.env.OPENAI_BASE_URL || "https://api.openai.com/v1").replace(
    /\/+$/,
    ""
  );

  const res = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.5,
      max_tokens: 450,
      messages: [
        { role: "system", content: systemPrompt },
        ...messages.map((m) => ({ role: m.role, content: m.content })),
      ],
    }),
    signal: AbortSignal.timeout(15000),
  });

  if (!res.ok) return null;

  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const reply = data?.choices?.[0]?.message?.content?.trim();
  return reply || null;
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const messages = sanitizeMessages(
    (body as { messages?: unknown } | null)?.messages
  );
  const lastMessage = messages[messages.length - 1];

  if (!lastMessage || lastMessage.role !== "user") {
    return Response.json(
      { error: "At least one user message is required." },
      { status: 400 }
    );
  }

  const systemPrompt = buildNexoraSystemPrompt();
  const localHints = getLocalNexoraReply(lastMessage.content);

  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  if (geminiKey) {
    try {
      const reply = await callGemini(geminiKey, systemPrompt, messages);
      if (reply) {
        const payload: ChatResponsePayload = {
          reply,
          provider: "gemini",
          suggestions: localHints.suggestions,
          showEnquiryAction: localHints.showEnquiryAction,
        };
        return Response.json(payload);
      }
    } catch {
      // Fall through to secondary provider or grounded local responder
    }
  }

  const openaiKey = process.env.OPENAI_API_KEY?.trim();
  if (openaiKey) {
    try {
      const reply = await callOpenAI(openaiKey, systemPrompt, messages);
      if (reply) {
        const payload: ChatResponsePayload = {
          reply,
          provider: "openai",
          suggestions: localHints.suggestions,
          showEnquiryAction: localHints.showEnquiryAction,
        };
        return Response.json(payload);
      }
    } catch {
      // Fall through to grounded local responder
    }
  }

  const payload: ChatResponsePayload = {
    reply: localHints.reply,
    provider: "local",
    suggestions: localHints.suggestions,
    showEnquiryAction: localHints.showEnquiryAction,
  };
  return Response.json(payload);
}
