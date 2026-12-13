import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  Loader2,
  RotateCcw,
  ShieldAlert,
  Stethoscope,
} from 'lucide-react';
import { useHealthAgent } from '../../context/HealthAgentContext';
import { HEALTH_TOPICS } from '../../data/healthKnowledge';
import type { AgentRespondPayload } from '../../types/health';

const COMMON_CONCERNS = [
  'Mild headache or tension',
  'Fatigue or low energy',
  'Dry mouth / possible dehydration',
  'Fever or chills',
  'Sore throat or cough',
  'Stomach discomfort or nausea',
  'Neck / shoulder stiffness',
  'Difficulty falling asleep',
];

const DURATIONS = ['Started today', '2–3 days', '4–7 days', 'More than 1 week'];

export function SymptomAwarenessView() {
  const {
    queryCentralAgentDirect,
    sendChatMessage,
    isAgentLoading,
    agentError,
    openTopic,
  } = useHealthAgent();

  const [selectedConcerns, setSelectedConcerns] = useState<string[]>([]);
  const [customDescription, setCustomDescription] = useState('');
  const [duration, setDuration] = useState(DURATIONS[0]);
  const [result, setResult] = useState<AgentRespondPayload | null>(null);
  const [error, setError] = useState<string | null>(null);

  const toggleConcern = (concern: string) => {
    setSelectedConcerns((prev) =>
      prev.includes(concern) ? prev.filter((c) => c !== concern) : [...prev, concern]
    );
  };

  const runAnalysis = async () => {
    if (selectedConcerns.length === 0 && !customDescription.trim()) {
      setError('Please select at least one general concern or describe your symptoms.');
      return;
    }

    setError(null);
    const composedPrompt = [
      'Symptom Awareness Request (Educational Only):',
      selectedConcerns.length > 0
        ? `Selected general concerns: ${selectedConcerns.join(', ')}.`
        : null,
      customDescription.trim()
        ? `Additional description: ${customDescription.trim()}`
        : null,
      `Duration: ${duration}.`,
      'Please ask relevant clarifying questions, explain possible general reasons without diagnosing, highlight warning signs, and state when medical evaluation is appropriate.',
    ]
      .filter(Boolean)
      .join(' ');

    const payload = await queryCentralAgentDirect({
      message: composedPrompt,
      mode: 'symptom',
      moduleContext: 'Symptom Awareness',
    });

    if (payload) {
      setResult(payload);
    } else {
      setError('request_failed');
    }
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    await runAnalysis();
  };

  const linkedTopics = (result?.suggestedTopicIds ?? [])
    .map((id) => HEALTH_TOPICS.find((t) => t.id === id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <div className="space-y-6">
      {/* Safety Disclaimer Banner */}
      <section className="flex items-start gap-3.5 rounded-2xl border border-amber-200 bg-amber-50/70 p-5 text-sm text-amber-950">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
        <div>
          <h2 className="font-display font-semibold text-amber-950">
            Educational Symptom Awareness — Not a Medical Diagnosis
          </h2>
          <p className="mt-1 leading-relaxed text-amber-900/90">
            This interactive module helps you understand general educational possibilities, self-care
            awareness, and warning signs. It never diagnoses medical conditions or replaces a
            licensed healthcare professional. If you experience severe pain, trouble breathing, chest
            pressure, sudden weakness, or confusion, seek emergency medical care immediately.
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Input Form */}
        <form
          onSubmit={handleAnalyze}
          className="rounded-2xl border border-slate-200/80 bg-white p-6 space-y-6 lg:col-span-6"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-teal-700">
              <Stethoscope className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-[#0B1F3A]">
                Describe General Symptoms
              </h3>
              <p className="text-xs text-slate-500">
                Processed by the single central HealthSphere AI Agent
              </p>
            </div>
          </div>

          {/* Common Concerns Selector */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2.5">
              Select Common Concerns (Optional)
            </label>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {COMMON_CONCERNS.map((concern) => {
                const active = selectedConcerns.includes(concern);
                return (
                  <button
                    key={concern}
                    type="button"
                    onClick={() => toggleConcern(concern)}
                    className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                      active
                        ? 'border-[#0D9488] bg-teal-50/70 text-[#0B1F3A]'
                        : 'border-slate-200 bg-slate-50/60 text-slate-700 hover:bg-slate-100/70'
                    }`}
                  >
                    <span>{concern}</span>
                    {active && <Check className="h-3.5 w-3.5 shrink-0 text-teal-700" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Duration */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">
              Approximate Duration
            </label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {DURATIONS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDuration(d)}
                  className={`rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors ${
                    duration === d
                      ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Free Text */}
          <div>
            <label
              htmlFor="symptom-notes"
              className="block text-xs font-semibold text-slate-700 mb-2"
            >
              Additional Context (English or Urdu — avoid sharing sensitive personal IDs)
            </label>
            <textarea
              id="symptom-notes"
              rows={4}
              value={customDescription}
              onChange={(e) => setCustomDescription(e.target.value)}
              placeholder="Example: Feeling tired and lightheaded after working outdoors in warm weather..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:outline-none"
            />
          </div>

          {error && (
            <div className="flex flex-col gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700 sm:flex-row sm:items-center sm:justify-between">
              <span>
                {error === 'request_failed'
                  ? (agentError ??
                    'Unable to complete symptom awareness inquiry right now. Please try again.')
                  : error}
              </span>
              {error === 'request_failed' && (
                <button
                  type="button"
                  disabled={isAgentLoading}
                  onClick={() => void runAnalysis()}
                  className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-50 shrink-0"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Retry</span>
                </button>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={isAgentLoading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0F766E] disabled:opacity-50"
          >
            {isAgentLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Evaluating Educational Context...</span>
              </>
            ) : (
              <>
                <Stethoscope className="h-4 w-4" />
                <span>Get Educational Symptom Guidance</span>
              </>
            )}
          </button>
        </form>

        {/* Agent Response Panel */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 flex flex-col justify-between lg:col-span-6">
          {!result && !isAgentLoading && (
            <div className="my-auto py-12 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-teal-700">
                <Stethoscope className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-base font-semibold text-[#0B1F3A]">
                Ready for Educational Symptom Review
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                Select concerns or describe how you feel on the left. HealthSphere AI will explain
                possible general factors, suggest clarifying questions, and highlight warning signs.
              </p>
            </div>
          )}

          {isAgentLoading && (
            <div className="my-auto flex flex-col items-center py-12 text-center">
              <Loader2 className="h-8 w-8 animate-spin text-teal-600" />
              <p className="mt-3 text-sm font-medium text-slate-700">
                Running Perception & Safety Decisioning...
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Checking red-flag indicators and organizing non-diagnostic guidance.
              </p>
            </div>
          )}

          {result && !isAgentLoading && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <span className="text-xs font-medium text-slate-500">
                    Knowledge Domain: <strong className="text-[#0B1F3A]">{result.category}</strong>
                  </span>
                </div>
                <span
                  className={`text-xs font-semibold ${
                    result.safetyLevel === 'urgent_warning'
                      ? 'text-red-700'
                      : result.safetyLevel === 'advisory'
                      ? 'text-amber-700'
                      : 'text-teal-700'
                  }`}
                >
                  {result.safetyLevel === 'urgent_warning'
                    ? 'Urgent Warning Flagged'
                    : result.safetyLevel === 'advisory'
                    ? 'Clinical Evaluation Advisory'
                    : 'Routine Educational Awareness'}
                </span>
              </div>

              {result.safetyLevel === 'urgent_warning' && result.emergencyGuidance && (
                <div className="flex items-start gap-3 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-900">
                  <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                  <div>
                    <p className="font-semibold">Immediate Emergency Attention Recommended</p>
                    <p className="mt-1 leading-relaxed">{result.emergencyGuidance}</p>
                  </div>
                </div>
              )}

              <div
                dir={result.detectedLanguage === 'ur' ? 'rtl' : 'ltr'}
                className={`text-sm leading-relaxed text-slate-800 whitespace-pre-line ${
                  result.detectedLanguage === 'ur' ? 'font-urdu text-right' : ''
                }`}
              >
                {result.reply}
              </div>

              {linkedTopics.length > 0 && (
                <div className="border-t border-slate-100 pt-4">
                  <p className="text-xs font-semibold text-slate-600 mb-2">
                    Related Library Guides
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {linkedTopics.map((topic) => (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => openTopic(topic.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-[#0B1F3A] hover:border-teal-300 hover:bg-sky-50"
                      >
                        <BookOpen className="h-3.5 w-3.5 text-teal-600" />
                        <span>{topic.title}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {result.followUpQuestions.length > 0 && (
                <div className="border-t border-slate-100 pt-4">
                  <p className="text-xs font-semibold text-slate-600 mb-2">
                    Ask a Follow-Up in HealthSphere AI Chatbot
                  </p>
                  <div className="flex flex-col gap-2">
                    {result.followUpQuestions.map((fq) => (
                      <button
                        key={fq}
                        type="button"
                        onClick={() =>
                          sendChatMessage(fq, {
                            mode: 'symptom',
                            moduleContext: 'Symptom Awareness',
                            navigateToChat: true,
                          })
                        }
                        className="flex items-center justify-between gap-2 rounded-xl border border-teal-200 bg-teal-50/60 px-3.5 py-2 text-left text-xs font-medium text-teal-900 transition-colors hover:bg-teal-100"
                      >
                        <span>{fq}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
