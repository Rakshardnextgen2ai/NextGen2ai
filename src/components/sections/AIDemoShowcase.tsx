"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  Sparkles,
  Play,
  GitBranch,
  Headset,
  Database,
  Check,
  Copy,
  ArrowRight,
  Cpu,
  Tag,
  ShieldCheck,
  Loader2,
} from "lucide-react";
import type { DemoAnalysisResult, DemoWorkflow } from "@/app/api/ai-demo/route";

interface WorkflowTab {
  id: DemoWorkflow;
  label: string;
  subtitle: string;
  icon: typeof GitBranch;
  presets: Array<{ label: string; text: string }>;
}

const WORKFLOW_TABS: WorkflowTab[] = [
  {
    id: "lead-routing",
    label: "Lead Qualification",
    subtitle: "Score intent, extract industry tags & route to the right architect",
    icon: GitBranch,
    presets: [
      {
        label: "Healthcare Portal",
        text: "Hi, we run a 12-clinic healthcare network and want a HIPAA-ready patient portal with AI appointment triage and WhatsApp reminders.",
      },
      {
        label: "Retail AI Search",
        text: "Looking to upgrade our e-commerce web platform with personalized product recommendations and an automated support assistant.",
      },
      {
        label: "Factory Automation",
        text: "We want to automate manual quality inspection reports across our manufacturing warehouse using computer vision and Python pipelines.",
      },
    ],
  },
  {
    id: "support-triage",
    label: "Support Triage",
    subtitle: "Detect urgency, classify sentiment & draft SLA-ready responses",
    icon: Headset,
    presets: [
      {
        label: "Urgent API Alert",
        text: "Urgent: Our CRM webhook sync stopped updating customer records on mobile this morning and our sales team needs this fixed today.",
      },
      {
        label: "Security Audit",
        text: "Can your team help us enable role-based access controls and SOC2 audit logging on our existing cloud dashboard?",
      },
      {
        label: "Feature Request",
        text: "We love the analytics dashboard! Could we add automated weekly PDF summaries emailed to our regional managers?",
      },
    ],
  },
  {
    id: "crm-enrichment",
    label: "CRM Contact Sync",
    subtitle: "Turn raw omnichannel messages into structured CRM records",
    icon: Database,
    presets: [
      {
        label: "EdTech Inquiry",
        text: "Hello from BrightLearn! We're launching an adaptive mobile & web learning app for 50,000 students and want unified WhatsApp + CRM onboarding.",
      },
      {
        label: "SaaS Scale-Up",
        text: "Our SaaS product is growing fast and we need Next.js performance tuning plus AI-driven customer health scoring inside our CRM.",
      },
      {
        label: "Multi-Channel Sync",
        text: "We receive inquiries via Instagram, website chat, and phone—we want every contact automatically connected into one smart pipeline.",
      },
    ],
  },
];

const INITIAL_RESULT: DemoAnalysisResult = {
  workflow: "lead-routing",
  intent: "Enterprise Solution Discovery",
  priority: "High",
  sentiment: "Positive",
  assignedTeam: "Senior Project Manager + AI Architect",
  extractedTags: ["Healthcare", "AI Security", "Workflow Automation"],
  connectedChannels: ["Inbound Lead", "AI Intent Classifier", "CRM Deal Card", "Discovery Scheduler"],
  suggestedReply:
    "Thanks for connecting with NextGen2AI! Based on your goals, our AI architecture team has prepared a tailored discovery agenda—let's schedule a quick walkthrough to map out your roadmap.",
  confidence: 97,
  provider: "local",
};

export function AIDemoShowcase() {
  const [activeWorkflow, setActiveWorkflow] = useState<DemoWorkflow>("lead-routing");
  const [message, setMessage] = useState<string>(WORKFLOW_TABS[0].presets[0].text);
  const [result, setResult] = useState<DemoAnalysisResult>(INITIAL_RESULT);
  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const currentTab = WORKFLOW_TABS.find((t) => t.id === activeWorkflow) ?? WORKFLOW_TABS[0];

  const runPipeline = async (workflow: DemoWorkflow, text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isRunning) return;

    setIsRunning(true);
    setError(null);

    try {
      const res = await fetch("/api/ai-demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ workflow, message: trimmed }),
      });

      if (!res.ok) {
        const errBody = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(errBody?.error || "Unable to run AI pipeline right now.");
      }

      const data = (await res.json()) as DemoAnalysisResult;
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsRunning(false);
    }
  };

  const handleTabChange = (tab: WorkflowTab) => {
    setActiveWorkflow(tab.id);
    const defaultText = tab.presets[0].text;
    setMessage(defaultText);
    void runPipeline(tab.id, defaultText);
  };

  const handlePresetClick = (presetText: string) => {
    setMessage(presetText);
    void runPipeline(activeWorkflow, presetText);
  };

  const handleCopyReply = async () => {
    try {
      await navigator.clipboard.writeText(result.suggestedReply);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleOpenEnquiry = () => {
    window.dispatchEvent(new CustomEvent("open-enquiry-modal"));
  };

  const priorityStyle =
    result.priority === "High"
      ? "bg-[#FF0870]/15 text-[#FF6BA8] border-[#FF0870]/40"
      : result.priority === "Medium"
        ? "bg-[#3068F8]/15 text-[#7BA4FF] border-[#3068F8]/40"
        : "bg-emerald-500/15 text-emerald-300 border-emerald-500/40";

  return (
    <section
      id="ai-demo"
      className="py-24 md:py-32 bg-[#020512] relative overflow-hidden border-y border-white/5"
    >
      {/* Ambient Logo-Inspired Glows */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute -top-24 left-1/4 w-[650px] h-[650px] rounded-full bg-[#3068F8]/10 blur-[150px]" />
        <div className="absolute -bottom-24 right-1/4 w-[650px] h-[650px] rounded-full bg-[#FF0870]/10 blur-[150px]" />
      </div>

      <div className="w-full max-w-[1920px] mx-auto px-6 md:px-12 xl:px-24 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#60A5FA] border border-[#3068F8]/40 rounded-full px-4 py-1.5 mb-5 bg-[#0A1633]/80"
            >
              <Sparkles size={14} className="text-[#FF0870]" />
              Interactive AI Showcase
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tighter"
            >
              Every Contact{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3068F8] via-[#A855F7] to-[#FF0870]">
                Connected by AI
              </span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/75 text-base md:text-lg max-w-xl leading-relaxed"
          >
            Test a live workflow below. Enter any customer inquiry or pick a scenario to see how our AI classifies intent, connects your CRM channels, and drafts instant responses.
          </motion.p>
        </div>

        {/* Workflow Selector Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {WORKFLOW_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.id === activeWorkflow;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabChange(tab)}
                className={`text-left rounded-2xl p-5 border transition-all duration-300 flex items-start gap-4 ${
                  isActive
                    ? "bg-[#0A1633] border-[#3068F8]/60 shadow-[0_0_30px_rgba(48,104,248,0.2)]"
                    : "bg-[#060C1D]/70 border-white/10 hover:border-white/25 hover:bg-[#0A1633]/50"
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 border transition-colors ${
                    isActive
                      ? "bg-[#3068F8]/20 border-[#3068F8]/50 text-[#60A5FA]"
                      : "bg-white/5 border-white/10 text-white/70"
                  }`}
                >
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="text-white font-bold text-base mb-1">{tab.label}</h3>
                  <p className="text-white/65 text-xs leading-relaxed">{tab.subtitle}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Main Playground Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Input & Presets */}
          <div className="lg:col-span-5 bg-[#070E22]/90 border border-white/10 rounded-3xl p-6 md:p-8 flex flex-col justify-between gap-6 shadow-2xl">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-white/60">
                  1. Try a sample contact message
                </span>
                <span className="text-[11px] font-medium text-[#60A5FA] bg-[#3068F8]/15 border border-[#3068F8]/30 px-2.5 py-0.5 rounded-full">
                  {currentTab.label}
                </span>
              </div>

              <div className="flex flex-wrap gap-2 mb-5">
                {currentTab.presets.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => handlePresetClick(preset.text)}
                    disabled={isRunning}
                    className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-all ${
                      message === preset.text
                        ? "bg-[#3068F8]/25 border-[#3068F8] text-white"
                        : "bg-white/5 border-white/10 text-white/75 hover:text-white hover:border-white/30"
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <label
                htmlFor="ai-demo-input"
                className="block text-xs font-semibold uppercase tracking-wider text-white/60 mb-2"
              >
                2. Or type your own message
              </label>
              <textarea
                id="ai-demo-input"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe a customer inquiry, support ticket, or project goal..."
                className="w-full bg-[#030712] border border-white/15 rounded-2xl p-4 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#3068F8] transition-colors resize-none leading-relaxed"
              />

              {error && (
                <p className="text-xs text-[#FF6BA8] mt-2" role="alert">
                  {error}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/10">
              <span className="text-xs text-white/50">
                Real-time pipeline • No data stored
              </span>
              <button
                type="button"
                onClick={() => void runPipeline(activeWorkflow, message)}
                disabled={isRunning || !message.trim()}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm text-white bg-gradient-to-r from-[#3068F8] to-[#FF0870] hover:opacity-95 disabled:opacity-45 shadow-[0_0_25px_rgba(48,104,248,0.35)] transition-all cursor-pointer"
              >
                {isRunning ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Play size={15} fill="currentColor" />
                    Run AI Pipeline
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Connected Network & Output */}
          <div className="lg:col-span-7 bg-[#070E22]/90 border border-white/10 rounded-3xl p-6 md:p-8 flex flex-col gap-6 shadow-2xl relative overflow-hidden">
            {/* Connected Node Pipeline */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-white/60 flex items-center gap-2">
                  <Cpu size={14} className="text-[#3068F8]" />
                  Connected Pipeline Nodes
                </span>
                <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  {result.confidence}% Match Confidence
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {result.connectedChannels.map((node, idx) => (
                  <motion.div
                    key={`${node}-${idx}`}
                    initial={{ opacity: 0.5, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.08 }}
                    className={`rounded-2xl p-3 border text-center relative ${
                      isRunning
                        ? "bg-[#0A1633] border-[#3068F8]/60 animate-pulse"
                        : "bg-[#040918] border-white/10"
                    }`}
                  >
                    <div
                      className={`w-2.5 h-2.5 rounded-full mx-auto mb-2 ${
                        idx < 2
                          ? "bg-[#FF0870] shadow-[0_0_10px_#FF0870]"
                          : "bg-[#3068F8] shadow-[0_0_10px_#3068F8]"
                      }`}
                    />
                    <p className="text-xs font-semibold text-white leading-snug">{node}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Extracted Analysis Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-[#040918] border border-white/10 rounded-2xl p-4">
                <p className="text-[11px] uppercase tracking-wider text-white/50 mb-1">
                  Detected Intent
                </p>
                <p className="text-sm font-bold text-white">{result.intent}</p>
              </div>

              <div className="bg-[#040918] border border-white/10 rounded-2xl p-4">
                <p className="text-[11px] uppercase tracking-wider text-white/50 mb-2">
                  Priority & Sentiment
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${priorityStyle}`}
                  >
                    {result.priority} Priority
                  </span>
                  <span className="text-xs font-medium text-white/80 bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-full">
                    {result.sentiment}
                  </span>
                </div>
              </div>

              <div className="bg-[#040918] border border-white/10 rounded-2xl p-4">
                <p className="text-[11px] uppercase tracking-wider text-white/50 mb-1">
                  Routed Owner
                </p>
                <p className="text-sm font-bold text-[#60A5FA]">{result.assignedTeam}</p>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-white/50 flex items-center gap-1 mr-1">
                <Tag size={13} />
                Extracted Tags:
              </span>
              {result.extractedTags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-medium text-white/90 bg-[#0A1633] border border-[#3068F8]/35 px-3 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* AI Draft Response */}
            <div className="bg-[#040918] border border-emerald-500/30 rounded-2xl p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <ShieldCheck size={14} />
                  AI-Generated Draft Response
                </span>
                <button
                  type="button"
                  onClick={() => void handleCopyReply()}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-white/75 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-1 rounded-full transition-colors"
                >
                  {copied ? (
                    <>
                      <Check size={13} className="text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      Copy Reply
                    </>
                  )}
                </button>
              </div>

              <p className="text-sm text-white/90 leading-relaxed">{result.suggestedReply}</p>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/5">
                <span className="text-xs text-white/50">
                  Want this connected to your website, WhatsApp & CRM?
                </span>
                <button
                  type="button"
                  onClick={handleOpenEnquiry}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-emerald-500 hover:bg-emerald-400 px-4 py-2 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all cursor-pointer"
                >
                  Build This for My Business
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
