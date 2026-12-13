import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Cpu,
  MessageSquareHeart,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { useHealthAgent } from '../../context/HealthAgentContext';
import {
  GARTNER_CAPABILITIES,
  KNOWLEDGE_DOMAINS,
} from '../../data/healthKnowledge';

export function AgentIntelligenceView() {
  const { analytics, setActiveSection } = useHealthAgent();

  return (
    <div className="space-y-8">
      {/* Architecture Hero Banner */}
      <section className="overflow-hidden rounded-2xl border border-sky-200/80 bg-white">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-teal-700">
                <Cpu className="h-4 w-4" />
                <span>Single Central AI Agent Architecture</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#0B1F3A] text-balance">
                Six-Dimension Agent Intelligence Framework
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                HealthSphere AI operates with ONE unified intelligent Health Awareness Agent—never
                disconnected bots. Every inquiry from the Chatbot, Symptom Awareness tool, and
                Wellness modules passes through the same six-dimension Gartner capability model:
                Perception, Decisioning, Actioning, Agency, Adaptability, and Knowledge.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setActiveSection('chatbot')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0F766E]"
              >
                <MessageSquareHeart className="h-4 w-4" />
                <span>Test Central Agent in Chatbot</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveSection('symptoms')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-50"
              >
                <span>Test Symptom Safety Decisioning</span>
              </button>
            </div>
          </div>

          <div className="relative min-h-[210px] bg-sky-50 lg:col-span-5">
            <img
              src="/src/assets/images/agent_intelligence_visual_1797088892794.jpg"
              alt="Isometric visualization of a single central AI reasoning core with structured pathways"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Capability Flow Diagram */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8">
        <div className="mb-5">
          <h3 className="font-display text-lg font-semibold text-[#0B1F3A]">
            End-to-End Agent Capability Flow
          </h3>
          <p className="text-xs text-slate-500">
            Core reasoning pipeline governed by Agency and supported continuously by Adaptability
            and Knowledge
          </p>
        </div>

        {/* Primary Horizontal Pipeline */}
        <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center lg:justify-between">
          {[
            {
              step: 'User Input',
              sub: 'English / Urdu query or symptom context',
              tone: 'bg-slate-100 text-[#0B1F3A] border-slate-200',
            },
            {
              step: 'Perception',
              sub: 'Intent, symptom cues & session context',
              tone: 'bg-sky-50 text-[#0B1F3A] border-sky-200',
            },
            {
              step: 'Decisioning',
              sub: 'Domain routing & red-flag safety triage',
              tone: 'bg-sky-50 text-[#0B1F3A] border-sky-200',
            },
            {
              step: 'Actioning',
              sub: 'Educational steps & follow-up prompts',
              tone: 'bg-teal-50 text-[#0B1F3A] border-teal-200',
            },
            {
              step: 'AI Response',
              sub: 'Safe, structured bilingual guidance',
              tone: 'bg-[#0B1F3A] text-white border-[#0B1F3A]',
            },
          ].map((node, index, arr) => (
            <React.Fragment key={node.step}>
              <div className={`flex-1 rounded-xl border p-4 text-center ${node.tone}`}>
                <p className="font-display text-sm font-bold">{node.step}</p>
                <p
                  className={`mt-1 text-[11px] leading-snug ${
                    node.step === 'AI Response' ? 'text-sky-100/90' : 'text-slate-600'
                  }`}
                >
                  {node.sub}
                </p>
              </div>
              {index < arr.length - 1 && (
                <div className="flex items-center justify-center text-teal-600">
                  <ArrowRight className="h-5 w-5 rotate-90 lg:rotate-0" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Supporting Cross-Cutting Pillars */}
        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="flex items-start gap-3 rounded-xl border border-teal-200/80 bg-teal-50/40 p-4">
            <SlidersHorizontal className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
            <div>
              <p className="font-display text-xs font-semibold text-[#0B1F3A]">
                Adaptability (Supports Complete Flow)
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Adapts English/Urdu language, tone, and concise vs. detailed depth dynamically across
                every stage.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-xl border border-sky-200/80 bg-sky-50/50 p-4">
            <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-[#0B1F3A]" />
            <div>
              <p className="font-display text-xs font-semibold text-[#0B1F3A]">
                Knowledge (Supports Complete Flow)
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Supplies 10 structured preventive healthcare domains to ground Perception,
                Decisioning, and Actioning.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
            <div>
              <p className="font-display text-xs font-semibold text-[#0B1F3A]">
                Agency (Governs Safety Boundaries)
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Independently orchestrates non-diagnostic guidance, never prescribes doses, and
                escalates emergencies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Live Last Reasoning Trace from Central Agent */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
              Live Central Agent Execution Trace
            </h3>
            <p className="text-xs text-slate-500">
              {analytics.lastTrace
                ? `Captured from your latest interaction (${analytics.lastCategory ?? 'HealthSphere AI'})`
                : 'Send any question in the AI Chatbot or Symptom Awareness module to inspect a live trace here.'}
            </p>
          </div>
        </div>

        {analytics.lastTrace ? (
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {(
              [
                ['Perception', analytics.lastTrace.perception],
                ['Decisioning', analytics.lastTrace.decisioning],
                ['Actioning', analytics.lastTrace.actioning],
                ['Agency', analytics.lastTrace.agency],
                ['Adaptability', analytics.lastTrace.adaptability],
                ['Knowledge', analytics.lastTrace.knowledge],
              ] as const
            ).map(([title, value]) => (
              <div
                key={title}
                className="rounded-xl border border-slate-100 bg-slate-50/70 p-4"
              >
                <p className="font-display text-xs font-semibold text-teal-700">{title}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">{value}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-4 rounded-xl border border-dashed border-slate-200 bg-slate-50/50 p-5 text-center text-xs text-slate-500">
            No live conversation trace recorded in this session yet. Ask a question in AI Health
            Chatbot to inspect real-time 6-dimension reasoning.
          </div>
        )}
      </section>

      {/* Six Capability Cards */}
      <section>
        <h3 className="mb-4 font-display text-lg font-semibold text-[#0B1F3A]">
          Gartner Six AI Agent Capability Dimensions
        </h3>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {GARTNER_CAPABILITIES.map((cap) => (
            <article
              key={cap.id}
              className="rounded-2xl border border-slate-200/80 bg-white p-6 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h4 className="font-display text-lg font-bold text-[#0B1F3A]">
                  {cap.number}. {cap.title}
                </h4>
                <span className="font-mono-tabular text-xs text-teal-700 font-medium">
                  Dimension {cap.number}
                </span>
              </div>

              <div className="space-y-3 text-xs leading-relaxed text-slate-700">
                <div>
                  <p className="font-semibold text-[#0B1F3A]">Definition</p>
                  <p className="mt-0.5 text-slate-600">{cap.definition}</p>
                </div>
                <div>
                  <p className="font-semibold text-[#0B1F3A]">
                    How It Works in HealthSphere AI
                  </p>
                  <p className="mt-0.5 text-slate-600">{cap.howItWorks}</p>
                </div>
                <div className="rounded-xl bg-sky-50/60 p-3 border border-sky-100">
                  <p className="font-semibold text-[#0B1F3A]">Practical Example</p>
                  <p className="mt-0.5 text-slate-700">{cap.practicalExample}</p>
                </div>
                <div>
                  <p className="font-semibold text-[#0B1F3A]">
                    Contribution to Application
                  </p>
                  <p className="mt-0.5 text-slate-600">{cap.contribution}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 10 Organized Knowledge Domains */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-6">
        <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
          Organized Knowledge Taxonomy (10 Domains)
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          Every user interaction is classified into one of these structured preventive health
          domains
        </p>
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {KNOWLEDGE_DOMAINS.map((domain, idx) => (
            <div
              key={domain}
              className="rounded-xl border border-slate-200/80 bg-slate-50/60 px-3.5 py-3 text-xs font-medium text-[#0B1F3A]"
            >
              <span className="font-mono-tabular text-teal-700 mr-1.5">
                {String(idx + 1).padStart(2, '0')}.
              </span>
              {domain}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
