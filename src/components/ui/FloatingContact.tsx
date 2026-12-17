"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Phone,
  MessageSquare,
  X,
  Send,
  Bot,
  RotateCcw,
  Sparkles,
  CalendarCheck,
} from "lucide-react";
import type { ChatMessage, ChatResponsePayload } from "@/lib/nexora-knowledge";

interface UIMessage extends ChatMessage {
  showEnquiryAction?: boolean;
}

const INITIAL_SUGGESTIONS = [
  "What services do you offer?",
  "Industries we serve",
  "View case studies",
  "Book a consultation",
];

const INITIAL_GREETING: UIMessage = {
  role: "assistant",
  content:
    "Hi there! I'm Nexora AI, your assistant for NextGen2AI. Ask me about our AI solutions, services, portfolio, or booking a project.",
};

export function FloatingContact() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState<UIMessage[]>([INITIAL_GREETING]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isChatOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading, isChatOpen]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const userMsg: UIMessage = { role: "user", content: trimmed };
    const nextHistory = [...messages, userMsg];

    setMessages(nextHistory);
    setInput("");
    setIsLoading(true);

    try {
      const apiMessages: ChatMessage[] = nextHistory
        .filter((_, idx) => idx > 0) // exclude static initial greeting from API turns
        .map(({ role, content }) => ({ role, content }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages }),
      });

      if (!res.ok) {
        throw new Error(`Chat request failed with ${res.status}`);
      }

      const data = (await res.json()) as ChatResponsePayload;

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply,
          showEnquiryAction: data.showEnquiryAction,
        },
      ]);

      if (data.suggestions && data.suggestions.length > 0) {
        setSuggestions(data.suggestions);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "I'm having trouble connecting right now. You can reach our team directly at +91-9538431415 or office@nextgen2ai.com, or open our quick enquiry form below.",
          showEnquiryAction: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleReset = () => {
    if (isLoading) return;
    setMessages([INITIAL_GREETING]);
    setSuggestions(INITIAL_SUGGESTIONS);
  };

  const handleOpenEnquiry = () => {
    setIsChatOpen(false);
    window.dispatchEvent(new CustomEvent("open-enquiry-modal"));
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
      {/* Chat Window */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9, transformOrigin: "bottom right" }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="bg-[#0A1633] border border-[#3068F8]/30 rounded-2xl shadow-[0_15px_50px_rgba(0,0,0,0.7),0_0_30px_rgba(48,104,248,0.2)] w-[330px] sm:w-[370px] mb-2 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#0A1633] via-[#1E3A8A] to-[#065F46] p-4 flex justify-between items-center border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="bg-emerald-500/20 border border-emerald-400/40 p-2 rounded-full relative">
                  <Bot size={20} className="text-emerald-300" />
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#0A1633]" />
                </div>
                <div>
                  <h3 className="text-white font-bold leading-tight flex items-center gap-1.5">
                    Nexora AI
                    <Sparkles size={13} className="text-emerald-300" />
                  </h3>
                  <p className="text-white/75 text-xs">NextGen2AI Assistant</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reset chat"
                  title="Reset chat"
                  className="text-white/75 hover:text-white p-1.5 rounded-full hover:bg-white/10 transition-colors"
                >
                  <RotateCcw size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsChatOpen(false)}
                  aria-label="Close chat"
                  className="text-white/75 hover:text-white p-1.5 rounded-full hover:bg-white/10 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Chat Area */}
            <div className="h-[310px] overflow-y-auto p-4 flex flex-col gap-3 bg-[#040814]">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex flex-col gap-2 max-w-[88%] ${
                    msg.role === "assistant" ? "self-start" : "self-end"
                  }`}
                >
                  <div
                    className={`rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                      msg.role === "assistant"
                        ? "bg-white/10 text-white rounded-tl-none border border-white/10"
                        : "bg-emerald-500 text-white rounded-tr-none shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                    }`}
                  >
                    {msg.content}
                  </div>

                  {msg.role === "assistant" && msg.showEnquiryAction && (
                    <button
                      type="button"
                      onClick={handleOpenEnquiry}
                      className="self-start inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 hover:text-white bg-emerald-500/15 hover:bg-emerald-500/30 border border-emerald-400/30 px-3 py-1.5 rounded-full transition-colors"
                    >
                      <CalendarCheck size={13} />
                      Open Quick Enquiry Form
                    </button>
                  )}
                </div>
              ))}

              {isLoading && (
                <div className="self-start bg-white/10 border border-white/10 rounded-2xl rounded-tl-none px-4 py-3 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-bounce [animation-delay:0ms]" />
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-bounce [animation-delay:150ms]" />
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-bounce [animation-delay:300ms]" />
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Reply Chips */}
            {suggestions.length > 0 && !isLoading && (
              <div className="px-3 py-2 bg-[#070D1F] border-t border-white/10 flex flex-wrap gap-1.5">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => void sendMessage(suggestion)}
                    className="text-xs text-white/85 hover:text-white bg-white/5 hover:bg-[#3068F8]/25 border border-white/10 hover:border-[#3068F8]/50 rounded-full px-2.5 py-1 transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}

            {/* Input Area */}
            <form
              onSubmit={handleSubmit}
              className="p-3 bg-[#0A1633] border-t border-white/10 flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Ask Nexora AI anything..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isLoading}
                className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-emerald-400/60 disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Send message"
                className="bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 disabled:hover:bg-emerald-500 p-2.5 rounded-full text-white shadow-[0_0_10px_rgba(16,185,129,0.3)] transition-all"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col gap-4 items-center">
        {/* Chat Bot Button */}
        <motion.button
          type="button"
          aria-label={isChatOpen ? "Close Nexora AI chat" : "Open Nexora AI chat"}
          onClick={() => setIsChatOpen(!isChatOpen)}
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-400 flex items-center justify-center text-white shadow-[0_0_20px_rgba(16,185,129,0.4)] border border-emerald-400/30 group relative z-50 transition-colors"
        >
          {isChatOpen ? (
            <X size={24} />
          ) : (
            <MessageSquare size={24} className="group-hover:animate-pulse" />
          )}
        </motion.button>

        {/* Call Button */}
        <motion.a
          href="tel:+919538431415"
          aria-label="Call NextGen2AI"
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="w-14 h-14 rounded-full bg-blue-600 hover:bg-blue-500 flex items-center justify-center text-white shadow-[0_0_20px_rgba(59,130,246,0.4)] border border-blue-400/30 group transition-colors"
        >
          <Phone size={24} className="group-hover:animate-pulse" />
        </motion.a>

        {/* WhatsApp Button */}
        <motion.a
          href="https://wa.me/919538431415"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE57] flex items-center justify-center text-white shadow-[0_0_20px_rgba(37,211,102,0.4)] border border-green-400/30 group relative transition-colors"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="group-hover:animate-pulse"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
          </svg>
        </motion.a>
      </div>
    </div>
  );
}
