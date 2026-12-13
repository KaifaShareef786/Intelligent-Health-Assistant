import React, { useState } from 'react';
import {
  Activity,
  Cpu,
  Download,
  Loader2,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { useHealthAgent } from '../../context/HealthAgentContext';

export function AboutView() {
  const { setActiveSection } = useHealthAgent();
  const [isExporting, setIsExporting] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  const handleDownloadZip = async () => {
    if (isExporting) return;
    setIsExporting(true);
    setExportError(null);
    try {
      const response = await fetch('/api/export/zip');
      if (!response.ok) {
        throw new Error('Failed to export project archive.');
      }
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'healthsphere-ai.zip';
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch {
      setExportError('Unable to generate ZIP download right now. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0B1F3A] text-teal-300">
            <Activity className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-teal-700">
              Individual Academic AI Project
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#0B1F3A]">
              HealthSphere AI — AI Health Awareness Assistant
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
              HealthSphere AI is an integrated preventive healthcare education dashboard and
              bilingual AI assistant built as an individual academic project. Rather than
              fragmenting user experience across multiple disconnected chatbots, it demonstrates
              how ONE central intelligent agent can unify conversational Q&A, symptom awareness,
              nutrition, fitness, mental wellness, preventive care, and real-time analytics.
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 space-y-3">
          <div className="flex items-center gap-2.5 text-[#0B1F3A]">
            <Cpu className="h-5 w-5 text-teal-600" />
            <h3 className="font-display text-base font-semibold">
              Single-Agent Architectural Principles
            </h3>
          </div>
          <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5 leading-relaxed">
            <li>
              <strong>One Central Agent:</strong> All chatbot turns, symptom awareness reviews,
              and module-level questions execute through one unified Gemini-backed reasoning engine.
            </li>
            <li>
              <strong>Gartner Six Dimensions:</strong> Structured around Perception, Decisioning,
              Actioning, Agency, Adaptability, and Knowledge.
            </li>
            <li>
              <strong>Bilingual Accessibility:</strong> Supports natural English and Urdu (اردو)
              conversations with context preservation across the active session.
            </li>
            <li>
              <strong>Integrated Analytics:</strong> Tracks real category interactions and library
              exploration transparently with Recharts visualizations.
            </li>
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 space-y-3">
          <div className="flex items-center gap-2.5 text-[#0B1F3A]">
            <ShieldAlert className="h-5 w-5 text-amber-600" />
            <h3 className="font-display text-base font-semibold">
              Medical Safety & Privacy Commitments
            </h3>
          </div>
          <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5 leading-relaxed">
            <li>
              <strong>Non-Diagnostic Scope:</strong> Provides educational preventive guidance only;
              never confirms a disease diagnosis.
            </li>
            <li>
              <strong>No Prescriptions or Dosages:</strong> Never recommends specific medication
              dosages or replaces licensed doctors and pharmacists.
            </li>
            <li>
              <strong>Emergency Red-Flag Escalation:</strong> Screens every inquiry for urgent
              warning signs and immediately directs users to local emergency services.
            </li>
            <li>
              <strong>Privacy-Safe State:</strong> Avoids collecting unnecessary sensitive
              identifiers and stores only aggregate non-sensitive metrics locally.
            </li>
          </ul>
        </section>
      </div>

      <section className="rounded-2xl border border-slate-200/80 bg-white p-6 space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
            <div>
              <h3 className="font-display text-sm font-semibold text-[#0B1F3A]">
                Explore & Export Complete Project
              </h3>
              <p className="mt-0.5 text-xs text-slate-600">
                Built with React, TypeScript, Tailwind CSS, Recharts, Express, and server-side
                Gemini API integration. Download the GitHub-ready ZIP archive (excludes secrets and
                build artifacts).
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              type="button"
              onClick={handleDownloadZip}
              disabled={isExporting}
              className="inline-flex items-center gap-2 rounded-xl border border-teal-300 bg-teal-50/70 px-4 py-2 text-xs font-semibold text-teal-900 hover:bg-teal-100 disabled:opacity-50 whitespace-nowrap"
            >
              {isExporting ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  <span>Preparing ZIP...</span>
                </>
              ) : (
                <>
                  <Download className="h-3.5 w-3.5" />
                  <span>Download Project ZIP</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('agent-intelligence')}
              className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-50 whitespace-nowrap"
            >
              Agent Intelligence
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('chatbot')}
              className="rounded-xl bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F766E] whitespace-nowrap"
            >
              Launch AI Chatbot
            </button>
          </div>
        </div>
        {exportError && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-700">
            {exportError}
          </div>
        )}
      </section>
    </div>
  );
}
