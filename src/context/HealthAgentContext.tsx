import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { HEALTH_TOPICS, KNOWLEDGE_DOMAINS } from '../data/healthKnowledge';
import type {
  AgentRespondPayload,
  AppSectionId,
  ChatMessage,
  KnowledgeDomain,
  LanguagePreference,
  TrackedAnalytics,
} from '../types/health';

const ANALYTICS_STORAGE_KEY = 'healthsphere_privacy_safe_analytics_v1';

interface PendingChatRetry {
  messageText: string;
  historyTurns: Array<{ role: 'user' | 'assistant'; content: string }>;
  mode: 'chat' | 'symptom' | 'module';
  moduleContext?: string;
}

function createInitialCategoryCounts(): Record<KnowledgeDomain, number> {
  return KNOWLEDGE_DOMAINS.reduce(
    (acc, domain) => {
      acc[domain] = 0;
      return acc;
    },
    {} as Record<KnowledgeDomain, number>
  );
}

function getTodayKey(): { date: string; label: string } {
  const now = new Date();
  const date = now.toISOString().slice(0, 10);
  const label = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  return { date, label };
}

function createInitialAnalytics(): TrackedAnalytics {
  const today = getTodayKey();
  return {
    chatSessions: 1,
    questionsAnswered: 0,
    symptomChecks: 0,
    topicsExplored: [],
    categoryCounts: createInitialCategoryCounts(),
    dailyActivity: [{ date: today.date, label: today.label, interactions: 0 }],
    lastTrace: null,
    lastCategory: null,
  };
}

function loadAnalytics(): TrackedAnalytics {
  try {
    const raw = localStorage.getItem(ANALYTICS_STORAGE_KEY);
    if (!raw) return createInitialAnalytics();
    const parsed = JSON.parse(raw) as Partial<TrackedAnalytics>;
    const counts = createInitialCategoryCounts();
    if (parsed.categoryCounts) {
      for (const domain of KNOWLEDGE_DOMAINS) {
        const val = parsed.categoryCounts[domain];
        if (typeof val === 'number' && val >= 0) {
          counts[domain] = val;
        }
      }
    }
    const today = getTodayKey();
    const daily = Array.isArray(parsed.dailyActivity) ? [...parsed.dailyActivity] : [];
    if (!daily.some((d) => d.date === today.date)) {
      daily.push({ date: today.date, label: today.label, interactions: 0 });
    }
    return {
      chatSessions:
        typeof parsed.chatSessions === 'number' && parsed.chatSessions >= 1
          ? parsed.chatSessions
          : 1,
      questionsAnswered:
        typeof parsed.questionsAnswered === 'number' ? parsed.questionsAnswered : 0,
      symptomChecks:
        typeof parsed.symptomChecks === 'number' ? parsed.symptomChecks : 0,
      topicsExplored: Array.isArray(parsed.topicsExplored) ? parsed.topicsExplored : [],
      categoryCounts: counts,
      dailyActivity: daily.slice(-7),
      lastTrace: parsed.lastTrace ?? null,
      lastCategory: parsed.lastCategory ?? null,
    };
  } catch {
    return createInitialAnalytics();
  }
}

interface HealthAgentContextValue {
  activeSection: AppSectionId;
  setActiveSection: (section: AppSectionId) => void;
  selectedTopicId: string;
  openTopic: (topicId: string) => void;
  languagePreference: LanguagePreference;
  setLanguagePreference: (lang: LanguagePreference) => void;
  detailLevel: 'concise' | 'detailed';
  setDetailLevel: (level: 'concise' | 'detailed') => void;
  messages: ChatMessage[];
  isAgentLoading: boolean;
  agentError: string | null;
  canRetryLastChat: boolean;
  clearAgentError: () => void;
  sendChatMessage: (
    text: string,
    options?: { mode?: 'chat' | 'symptom' | 'module'; moduleContext?: string; navigateToChat?: boolean }
  ) => Promise<AgentRespondPayload | null>;
  retryLastChatMessage: () => Promise<AgentRespondPayload | null>;
  queryCentralAgentDirect: (params: {
    message: string;
    mode: 'symptom' | 'module';
    moduleContext: string;
  }) => Promise<AgentRespondPayload | null>;
  clearChatSession: () => void;
  analytics: TrackedAnalytics;
  resetAnalytics: () => void;
  totalTopicsCount: number;
  totalCategoriesCount: number;
}

const HealthAgentContext = createContext<HealthAgentContextValue | null>(null);

export function HealthAgentProvider({ children }: { children: React.ReactNode }) {
  const [activeSection, setActiveSection] = useState<AppSectionId>('dashboard');
  const [selectedTopicId, setSelectedTopicId] = useState<string>(HEALTH_TOPICS[0].id);
  const [languagePreference, setLanguagePreference] = useState<LanguagePreference>('auto');
  const [detailLevel, setDetailLevel] = useState<'concise' | 'detailed'>('detailed');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isAgentLoading, setIsAgentLoading] = useState<boolean>(false);
  const [agentError, setAgentError] = useState<string | null>(null);
  const [pendingChatRetry, setPendingChatRetry] = useState<PendingChatRetry | null>(null);
  const [analytics, setAnalytics] = useState<TrackedAnalytics>(() => loadAnalytics());

  useEffect(() => {
    try {
      localStorage.setItem(ANALYTICS_STORAGE_KEY, JSON.stringify(analytics));
    } catch {
      // Ignore storage quota restrictions cleanly
    }
  }, [analytics]);

  const recordInteraction = useCallback(
    (category: KnowledgeDomain, payload: AgentRespondPayload, isSymptom: boolean) => {
      const today = getTodayKey();
      setAnalytics((prev) => {
        const nextDaily = [...prev.dailyActivity];
        const todayIdx = nextDaily.findIndex((d) => d.date === today.date);
        if (todayIdx >= 0) {
          nextDaily[todayIdx] = {
            ...nextDaily[todayIdx],
            interactions: nextDaily[todayIdx].interactions + 1,
          };
        } else {
          nextDaily.push({ date: today.date, label: today.label, interactions: 1 });
        }
        return {
          ...prev,
          questionsAnswered: prev.questionsAnswered + 1,
          symptomChecks: isSymptom ? prev.symptomChecks + 1 : prev.symptomChecks,
          categoryCounts: {
            ...prev.categoryCounts,
            [category]: (prev.categoryCounts[category] ?? 0) + 1,
          },
          dailyActivity: nextDaily.slice(-7),
          lastTrace: payload.agentTrace,
          lastCategory: category,
        };
      });
    },
    []
  );

  const openTopic = useCallback((topicId: string) => {
    setSelectedTopicId(topicId);
    setActiveSection('library');
    setAnalytics((prev) => {
      if (prev.topicsExplored.includes(topicId)) return prev;
      return {
        ...prev,
        topicsExplored: [...prev.topicsExplored, topicId],
      };
    });
  }, []);

  const callBackendAgent = useCallback(
    async (
      messageText: string,
      historyTurns: Array<{ role: 'user' | 'assistant'; content: string }>,
      mode: 'chat' | 'symptom' | 'module',
      moduleContext?: string
    ): Promise<AgentRespondPayload | null> => {
      setIsAgentLoading(true);
      setAgentError(null);

      try {
        const response = await fetch('/api/agent/respond', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: messageText,
            history: historyTurns,
            languagePreference,
            mode,
            moduleContext,
            detailLevel,
          }),
        });

        const rawText = await response.text();
        let data: unknown = null;
        try {
          data = rawText ? JSON.parse(rawText) : null;
        } catch {
          data = null;
        }

        if (!response.ok) {
          const errorBody = data as { error?: unknown } | null;
          if (typeof errorBody?.error === 'string' && errorBody.error.trim()) {
            setAgentError(errorBody.error);
          } else if (response.status === 404) {
            setAgentError(
              'AI backend endpoint (/api/agent/respond) was not found. Ensure the server or Vercel API functions are deployed.'
            );
          } else if (response.status === 504) {
            setAgentError(
              'The AI request timed out while waiting for a response. Please retry.'
            );
          } else {
            setAgentError(
              `HealthSphere AI returned status ${response.status}. Please try again.`
            );
          }
          return null;
        }

        const payload = data as AgentRespondPayload | null;
        if (!payload || typeof payload.reply !== 'string') {
          setAgentError(
            'Unexpected response format from AI backend. Please verify /api/agent/respond deployment.'
          );
          return null;
        }

        recordInteraction(payload.category, payload, mode === 'symptom');
        return payload;
      } catch {
        setAgentError(
          'Unable to reach HealthSphere AI backend. Please check your internet connection and try again.'
        );
        return null;
      } finally {
        setIsAgentLoading(false);
      }
    },
    [detailLevel, languagePreference, recordInteraction]
  );

  const appendAssistantMessage = useCallback(
    (payload: AgentRespondPayload, moduleContext?: string) => {
      const assistantMsg: ChatMessage = {
        id: `a_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        role: 'assistant',
        content: payload.reply,
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
        language: payload.detectedLanguage,
        category: payload.category,
        safetyLevel: payload.safetyLevel,
        emergencyGuidance: payload.emergencyGuidance,
        followUpQuestions: payload.followUpQuestions,
        suggestedTopicIds: payload.suggestedTopicIds,
        agentTrace: payload.agentTrace,
        moduleOrigin: moduleContext,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    },
    []
  );

  const sendChatMessage = useCallback(
    async (
      text: string,
      options?: {
        mode?: 'chat' | 'symptom' | 'module';
        moduleContext?: string;
        navigateToChat?: boolean;
      }
    ): Promise<AgentRespondPayload | null> => {
      const trimmed = text.trim();
      if (!trimmed || isAgentLoading) return null;

      if (options?.navigateToChat) {
        setActiveSection('chatbot');
      }

      const mode = options?.mode ?? 'chat';
      const userMsg: ChatMessage = {
        id: `u_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        role: 'user',
        content: trimmed,
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
        moduleOrigin: options?.moduleContext,
      };

      const historySnapshot = messages.slice(-10).map((m) => ({
        role: m.role,
        content: m.content,
      }));

      setMessages((prev) => [...prev, userMsg]);
      setPendingChatRetry({
        messageText: trimmed,
        historyTurns: historySnapshot,
        mode,
        moduleContext: options?.moduleContext,
      });

      const payload = await callBackendAgent(
        trimmed,
        historySnapshot,
        mode,
        options?.moduleContext
      );

      if (payload) {
        setPendingChatRetry(null);
        appendAssistantMessage(payload, options?.moduleContext);
      }

      return payload;
    },
    [appendAssistantMessage, callBackendAgent, isAgentLoading, messages]
  );

  const retryLastChatMessage = useCallback(async (): Promise<AgentRespondPayload | null> => {
    if (!pendingChatRetry || isAgentLoading) return null;
    const payload = await callBackendAgent(
      pendingChatRetry.messageText,
      pendingChatRetry.historyTurns,
      pendingChatRetry.mode,
      pendingChatRetry.moduleContext
    );
    if (payload) {
      const origin = pendingChatRetry.moduleContext;
      setPendingChatRetry(null);
      appendAssistantMessage(payload, origin);
    }
    return payload;
  }, [appendAssistantMessage, callBackendAgent, isAgentLoading, pendingChatRetry]);

  const queryCentralAgentDirect = useCallback(
    async ({
      message,
      mode,
      moduleContext,
    }: {
      message: string;
      mode: 'symptom' | 'module';
      moduleContext: string;
    }): Promise<AgentRespondPayload | null> => {
      const trimmed = message.trim();
      if (!trimmed || isAgentLoading) return null;
      return callBackendAgent(trimmed, [], mode, moduleContext);
    },
    [callBackendAgent, isAgentLoading]
  );

  const clearChatSession = useCallback(() => {
    setMessages([]);
    setAgentError(null);
    setPendingChatRetry(null);
    setAnalytics((prev) => ({
      ...prev,
      chatSessions: prev.chatSessions + 1,
    }));
  }, []);

  const resetAnalytics = useCallback(() => {
    const fresh = createInitialAnalytics();
    setAnalytics(fresh);
  }, []);

  const clearAgentError = useCallback(() => {
    setAgentError(null);
    setPendingChatRetry(null);
  }, []);

  return (
    <HealthAgentContext.Provider
      value={{
        activeSection,
        setActiveSection,
        selectedTopicId,
        openTopic,
        languagePreference,
        setLanguagePreference,
        detailLevel,
        setDetailLevel,
        messages,
        isAgentLoading,
        agentError,
        canRetryLastChat: Boolean(pendingChatRetry),
        clearAgentError,
        sendChatMessage,
        retryLastChatMessage,
        queryCentralAgentDirect,
        clearChatSession,
        analytics,
        resetAnalytics,
        totalTopicsCount: HEALTH_TOPICS.length,
        totalCategoriesCount: KNOWLEDGE_DOMAINS.length,
      }}
    >
      {children}
    </HealthAgentContext.Provider>
  );
}

export function useHealthAgent(): HealthAgentContextValue {
  const ctx = useContext(HealthAgentContext);
  if (!ctx) {
    throw new Error('useHealthAgent must be used inside HealthAgentProvider');
  }
  return ctx;
}
