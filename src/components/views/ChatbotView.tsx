import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Cpu,
  Loader2,
  MessageSquareHeart,
  RotateCcw,
  Send,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { useHealthAgent } from '../../context/HealthAgentContext';
import {
  HEALTH_TOPICS,
  SUGGESTED_CHAT_QUESTIONS,
  URDU_SUGGESTED_QUESTIONS,
} from '../../data/healthKnowledge';

export function ChatbotView() {
  const {
    messages,
    isAgentLoading,
    agentError,
    canRetryLastChat,
    clearAgentError,
    sendChatMessage,
    retryLastChatMessage,
    clearChatSession,
    languagePreference,
    setLanguagePreference,
    detailLevel,
    setDetailLevel,
    openTopic,
  } = useHealthAgent();

  const [input, setInput] = useState('');
  const [expandedTraceId, setExpandedTraceId] = useState<string | null>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isAgentLoading]);

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend ?? input).trim();
    if (!query || isAgentLoading) return;
    if (!textToSend) setInput('');
    await sendChatMessage(query, { mode: 'chat', moduleContext: 'AI Health Chatbot' });
  };

  const showUrduPrompts = languagePreference === 'ur';

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Main Conversational Panel */}
      <section className="flex h-[calc(100vh-8.5rem)] min-h-[540px] flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white lg:col-span-8">
        {/* Chat Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-teal-700">
              <MessageSquareHeart className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-base font-semibold text-[#0B1F3A]">
                HealthSphere AI Assistant
              </h2>
              <p className="text-xs text-slate-500">
                Single Central Health Awareness Agent · Bilingual (English & اردو)
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Explanation Depth Switch */}
            <div
              role="group"
              aria-label="Response depth"
              className="flex items-center rounded-lg bg-slate-100 p-0.5 text-xs"
            >
              <button
                type="button"
                onClick={() => setDetailLevel('concise')}
                className={`rounded-md px-2.5 py-1 font-medium transition-colors whitespace-nowrap ${
                  detailLevel === 'concise'
                    ? 'bg-white text-[#0B1F3A] shadow-xs'
                    : 'text-slate-600 hover:text-[#0B1F3A]'
                }`}
              >
                Concise
              </button>
              <button
                type="button"
                onClick={() => setDetailLevel('detailed')}
                className={`rounded-md px-2.5 py-1 font-medium transition-colors whitespace-nowrap ${
                  detailLevel === 'detailed'
                    ? 'bg-white text-[#0B1F3A] shadow-xs'
                    : 'text-slate-600 hover:text-[#0B1F3A]'
                }`}
              >
                Detailed
              </button>
            </div>

            <button
              type="button"
              onClick={clearChatSession}
              disabled={messages.length === 0 && !agentError}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-40 whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Clear Chat</span>
            </button>
          </div>
        </div>

        {/* Message Stream */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5 bg-slate-50/40">
          {messages.length === 0 && (
            <div className="mx-auto max-w-xl py-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100/80 text-teal-700">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-[#0B1F3A]">
                Ask a Preventive Health Question
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Start a conversation in English or Urdu. HealthSphere AI remembers session context,
                screens for warning signs, and links you to relevant educational guides.
              </p>

              <div className="mt-6 flex flex-wrap justify-center gap-2">
                {(showUrduPrompts ? URDU_SUGGESTED_QUESTIONS : SUGGESTED_CHAT_QUESTIONS)
                  .slice(0, 4)
                  .map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => handleSend(q)}
                      dir={showUrduPrompts ? 'rtl' : 'ltr'}
                      className={`rounded-xl border border-sky-200 bg-white px-3.5 py-2 text-xs font-medium text-[#0B1F3A] transition-colors hover:border-teal-400 hover:bg-sky-50 ${
                        showUrduPrompts ? 'font-urdu' : ''
                      }`}
                    >
                      {q}
                    </button>
                  ))}
              </div>
            </div>
          )}

          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            const isUrdu = msg.language === 'ur' || /[\u0600-\u06FF]/.test(msg.content);
            const traceOpen = expandedTraceId === msg.id;
            const linkedTopics = (msg.suggestedTopicIds ?? [])
              .map((id) => HEALTH_TOPICS.find((t) => t.id === id))
              .filter((t): t is NonNullable<typeof t> => Boolean(t));

            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] sm:max-w-[80%] rounded-2xl px-4 py-3.5 ${
                    isUser
                      ? 'bg-[#0B1F3A] text-white'
                      : 'border border-slate-200/80 bg-white text-slate-800'
                  }`}
                >
                  {/* Emergency Banner inside assistant message */}
                  {!isUser &&
                    msg.safetyLevel === 'urgent_warning' &&
                    msg.emergencyGuidance && (
                      <div className="mb-3 flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50 p-3 text-xs text-red-900">
                        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                        <div>
                          <p className="font-semibold">Immediate Emergency Guidance</p>
                          <p className="mt-0.5 leading-relaxed">{msg.emergencyGuidance}</p>
                        </div>
                      </div>
                    )}

                  {/* Advisory Notice */}
                  {!isUser && msg.safetyLevel === 'advisory' && (
                    <div className="mb-2.5 flex items-center gap-2 rounded-lg bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-800">
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-600" />
                      <span>Medical evaluation recommended if symptoms persist or worsen.</span>
                    </div>
                  )}

                  <div
                    dir={isUrdu ? 'rtl' : 'ltr'}
                    className={`text-sm leading-relaxed whitespace-pre-line ${
                      isUrdu ? 'font-urdu text-right' : ''
                    }`}
                  >
                    {msg.content}
                  </div>

                  {/* Message Metadata */}
                  <div
                    className={`mt-2.5 flex flex-wrap items-center justify-between gap-3 text-[11px] ${
                      isUser ? 'text-sky-200/80' : 'text-slate-400'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-mono-tabular">{msg.timestamp}</span>
                      {!isUser && msg.category && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-slate-600 font-medium">{msg.category}</span>
                        </>
                      )}
                    </div>

                    {!isUser && msg.agentTrace && (
                      <button
                        type="button"
                        onClick={() => setExpandedTraceId(traceOpen ? null : msg.id)}
                        className="inline-flex items-center gap-1 font-medium text-teal-700 hover:text-teal-800"
                      >
                        <Cpu className="h-3 w-3" />
                        <span>Agent Reasoning</span>
                        {traceOpen ? (
                          <ChevronUp className="h-3 w-3" />
                        ) : (
                          <ChevronDown className="h-3 w-3" />
                        )}
                      </button>
                    )}
                  </div>

                  {/* Expandable 6-Dimension Gartner Trace */}
                  {!isUser && msg.agentTrace && traceOpen && (
                    <div className="mt-3 rounded-xl border border-sky-100 bg-sky-50/50 p-3 text-xs text-slate-700 space-y-1.5">
                      <p>
                        <strong className="text-[#0B1F3A]">Perception:</strong>{' '}
                        {msg.agentTrace.perception}
                      </p>
                      <p>
                        <strong className="text-[#0B1F3A]">Decisioning:</strong>{' '}
                        {msg.agentTrace.decisioning}
                      </p>
                      <p>
                        <strong className="text-[#0B1F3A]">Actioning:</strong>{' '}
                        {msg.agentTrace.actioning}
                      </p>
                      <p>
                        <strong className="text-[#0B1F3A]">Agency:</strong>{' '}
                        {msg.agentTrace.agency}
                      </p>
                      <p>
                        <strong className="text-[#0B1F3A]">Adaptability:</strong>{' '}
                        {msg.agentTrace.adaptability}
                      </p>
                      <p>
                        <strong className="text-[#0B1F3A]">Knowledge:</strong>{' '}
                        {msg.agentTrace.knowledge}
                      </p>
                    </div>
                  )}
                </div>

                {/* Linked Library Guides & Follow-up Chips */}
                {!isUser && (linkedTopics.length > 0 || (msg.followUpQuestions?.length ?? 0) > 0) && (
                  <div className="mt-2 max-w-[88%] sm:max-w-[80%] space-y-2">
                    {linkedTopics.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {linkedTopics.map((topic) => (
                          <button
                            key={topic.id}
                            type="button"
                            onClick={() => openTopic(topic.id)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-[#0B1F3A] hover:border-teal-300 hover:bg-sky-50"
                          >
                            <BookOpen className="h-3 w-3 text-teal-600" />
                            <span>Read: {topic.title}</span>
                          </button>
                        ))}
                      </div>
                    )}

                    {msg.followUpQuestions && msg.followUpQuestions.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {msg.followUpQuestions.map((fq) => (
                          <button
                            key={fq}
                            type="button"
                            disabled={isAgentLoading}
                            onClick={() => handleSend(fq)}
                            dir={isUrdu ? 'rtl' : 'ltr'}
                            className={`inline-flex items-center gap-1 rounded-lg border border-teal-200 bg-teal-50/70 px-3 py-1.5 text-xs font-medium text-teal-800 transition-colors hover:bg-teal-100 disabled:opacity-50 ${
                              isUrdu ? 'font-urdu' : ''
                            }`}
                          >
                            <span>{fq}</span>
                            <ArrowRight className="h-3 w-3 shrink-0" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}

          {isAgentLoading && (
            <div className="flex items-start">
              <div className="flex items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 text-sm text-slate-600">
                <Loader2 className="h-4 w-4 animate-spin text-teal-600" />
                <span>HealthSphere AI is analyzing context & safety boundaries...</span>
              </div>
            </div>
          )}

          {agentError && (
            <div className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                <span>{agentError}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {canRetryLastChat && (
                  <button
                    type="button"
                    disabled={isAgentLoading}
                    onClick={() => void retryLastChatMessage()}
                    className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Retry</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={clearAgentError}
                  className="rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100/60"
                >
                  Dismiss
                </button>
              </div>
            </div>
          )}

          <div ref={scrollEndRef} />
        </div>

        {/* Input Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="border-t border-slate-100 bg-white p-4"
        >
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              dir={languagePreference === 'ur' ? 'rtl' : 'ltr'}
              placeholder={
                languagePreference === 'ur'
                  ? 'صحت، غذا، نیند یا علامات کے بارے میں سوال پوچھیں...'
                  : 'Ask a health, nutrition, sleep, fitness, or symptom awareness question...'
              }
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              disabled={isAgentLoading || !input.trim()}
              aria-label="Send message"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#0D9488] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0F766E] disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              <Send className="h-4 w-4" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </div>
        </form>
      </section>

      {/* Right Context Rail: Suggested Questions, Language & Safety */}
      <aside className="space-y-5 lg:col-span-4">
        {/* Language Toggle Card */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
          <h3 className="font-display text-sm font-semibold text-[#0B1F3A]">
            Bilingual Response Mode
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Switch response language or leave on Auto to match your message.
          </p>
          <div className="mt-3 grid grid-cols-3 gap-1.5 rounded-xl bg-slate-100 p-1">
            {(
              [
                { id: 'auto', label: 'Auto' },
                { id: 'en', label: 'English' },
                { id: 'ur', label: 'اردو' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLanguagePreference(opt.id)}
                className={`rounded-lg py-1.5 text-xs font-medium transition-colors ${
                  languagePreference === opt.id
                    ? 'bg-white text-[#0B1F3A] shadow-xs'
                    : 'text-slate-600 hover:text-[#0B1F3A]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Suggested Questions */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
          <h3 className="font-display text-sm font-semibold text-[#0B1F3A]">
            Suggested Questions
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Click any topic to ask HealthSphere AI Assistant immediately.
          </p>

          <div className="mt-3 space-y-2">
            {(showUrduPrompts ? URDU_SUGGESTED_QUESTIONS : SUGGESTED_CHAT_QUESTIONS).map(
              (question) => (
                <button
                  key={question}
                  type="button"
                  disabled={isAgentLoading}
                  onClick={() => handleSend(question)}
                  dir={showUrduPrompts ? 'rtl' : 'ltr'}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5 text-left text-xs font-medium text-[#0B1F3A] transition-colors hover:border-teal-300 hover:bg-sky-50/70 disabled:opacity-50 ${
                    showUrduPrompts ? 'font-urdu text-right' : ''
                  }`}
                >
                  <span>{question}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                </button>
              )
            )}
          </div>
        </div>

        {/* Medical Safety Boundary Card */}
        <div className="rounded-2xl border border-sky-200/80 bg-sky-50/60 p-5 text-xs text-slate-700 space-y-2">
          <p className="font-display text-sm font-semibold text-[#0B1F3A]">
            Medical Safety Boundaries
          </p>
          <p className="leading-relaxed">
            HealthSphere AI provides general preventive health awareness and educational guidance only.
          </p>
          <ul className="space-y-1 text-slate-600 list-disc pl-4">
            <li>Never confirms disease diagnoses</li>
            <li>Never prescribes medicine or dosages</li>
            <li>Detects emergency warning signs and directs to urgent local care</li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
