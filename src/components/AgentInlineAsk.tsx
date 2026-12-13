import React, { useState } from 'react';
import {
  ArrowRight,
  Loader2,
  MessageSquareHeart,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { useHealthAgent } from '../context/HealthAgentContext';
import type { AgentRespondPayload } from '../types/health';

interface AgentInlineAskProps {
  moduleName: string;
  placeholder: string;
  quickPrompts: string[];
}

export function AgentInlineAsk({
  moduleName,
  placeholder,
  quickPrompts,
}: AgentInlineAskProps) {
  const {
    queryCentralAgentDirect,
    sendChatMessage,
    isAgentLoading,
    agentError,
  } = useHealthAgent();
  const [question, setQuestion] = useState('');
  const [lastPrompt, setLastPrompt] = useState<string | null>(null);
  const [result, setResult] = useState<AgentRespondPayload | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed || isAgentLoading) return;
    setError(null);
    setLastPrompt(trimmed);
    const res = await queryCentralAgentDirect({
      message: trimmed,
      mode: 'module',
      moduleContext: moduleName,
    });
    if (res) {
      setResult(res);
      setQuestion('');
    } else {
      setError('request_failed');
    }
  };

  const handleContinueInChat = async (followUp: string) => {
    await sendChatMessage(followUp, {
      mode: 'chat',
      moduleContext: moduleName,
      navigateToChat: true,
    });
  };

  return (
    <section className="rounded-2xl border border-sky-200/80 bg-white p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-display text-lg font-semibold text-[#0B1F3A]">
            Ask HealthSphere AI about {moduleName}
          </h3>
          <p className="text-sm text-slate-600">
            Connected directly to the single central HealthSphere AI Health Awareness Agent.
          </p>
        </div>
        <span className="text-xs font-medium text-teal-700 whitespace-nowrap">
          Educational Guidance · English & اردو
        </span>
      </div>

      {/* Quick Prompt Buttons */}
      <div className="mt-4 flex flex-wrap gap-2">
        {quickPrompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            disabled={isAgentLoading}
            onClick={() => handleSubmit(prompt)}
            className="rounded-lg border border-sky-200 bg-sky-50/70 px-3 py-1.5 text-left text-xs font-medium text-[#0B1F3A] transition-colors hover:bg-sky-100 disabled:opacity-60"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit(question);
        }}
        className="mt-4 flex flex-col gap-2 sm:flex-row"
      >
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder={placeholder}
          className="flex-1 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:outline-none"
        />
        <button
          type="submit"
          disabled={isAgentLoading || !question.trim()}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#13325B] disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap shrink-0"
        >
          {isAgentLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Analyzing...</span>
            </>
          ) : (
            <>
              <MessageSquareHeart className="h-4 w-4" />
              <span>Ask Agent</span>
            </>
          )}
        </button>
      </form>

      {error && (
        <div className="mt-4 flex flex-col gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 sm:flex-row sm:items-center sm:justify-between">
          <span>
            {agentError ?? 'Unable to reach HealthSphere AI right now. Please try again.'}
          </span>
          {lastPrompt && (
            <button
              type="button"
              disabled={isAgentLoading}
              onClick={() => void handleSubmit(lastPrompt)}
              className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-50 shrink-0"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Retry</span>
            </button>
          )}
        </div>
      )}

      {result && (
        <div className="mt-5 border-t border-slate-100 pt-5 space-y-4">
          {result.safetyLevel === 'urgent_warning' && result.emergencyGuidance && (
            <div className="flex items-start gap-3 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-900">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              <div>
                <p className="font-semibold">Urgent Medical Attention Notice</p>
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

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 pt-1">
            <span>
              Knowledge Domain: <strong className="text-slate-700">{result.category}</strong>
            </span>
            <span>Safety Mode: Non-diagnostic educational response</span>
          </div>

          {result.followUpQuestions.length > 0 && (
            <div className="pt-2">
              <p className="text-xs font-medium text-slate-500 mb-2">
                Continue this topic in the full AI Chatbot:
              </p>
              <div className="flex flex-wrap gap-2">
                {result.followUpQuestions.map((fq) => (
                  <button
                    key={fq}
                    type="button"
                    onClick={() => handleContinueInChat(fq)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50/60 px-3 py-1.5 text-xs font-medium text-teal-800 transition-colors hover:bg-teal-100"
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
  );
}
