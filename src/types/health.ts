export type AppSectionId =
  | 'dashboard'
  | 'chatbot'
  | 'library'
  | 'symptoms'
  | 'nutrition'
  | 'fitness'
  | 'mental-wellness'
  | 'preventive'
  | 'analytics'
  | 'agent-intelligence'
  | 'about';

export type SupportedLanguage = 'en' | 'ur';
export type LanguagePreference = 'auto' | 'en' | 'ur';

export type KnowledgeDomain =
  | 'General Health Awareness'
  | 'Nutrition'
  | 'Fitness'
  | 'Mental Wellness'
  | 'Sleep'
  | 'Hygiene'
  | 'Preventive Healthcare'
  | 'Common Health Conditions'
  | 'First Aid Awareness'
  | 'Healthy Lifestyle';

export type SafetyLevel = 'routine' | 'advisory' | 'urgent_warning';

export interface AgentTrace {
  perception: string;
  decisioning: string;
  actioning: string;
  agency: string;
  adaptability: string;
  knowledge: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  language?: SupportedLanguage;
  category?: KnowledgeDomain;
  safetyLevel?: SafetyLevel;
  emergencyGuidance?: string;
  followUpQuestions?: string[];
  suggestedTopicIds?: string[];
  agentTrace?: AgentTrace;
  moduleOrigin?: string;
}

export interface AgentRespondRequest {
  message: string;
  history: Array<{ role: 'user' | 'assistant'; content: string }>;
  languagePreference: LanguagePreference;
  mode: 'chat' | 'symptom' | 'module';
  moduleContext?: string;
  detailLevel?: 'concise' | 'detailed';
}

export interface AgentRespondPayload {
  reply: string;
  detectedLanguage: SupportedLanguage;
  category: KnowledgeDomain;
  safetyLevel: SafetyLevel;
  emergencyGuidance?: string;
  followUpQuestions: string[];
  suggestedTopicIds: string[];
  agentTrace: AgentTrace;
}

export interface HealthTopic {
  id: string;
  title: string;
  category: KnowledgeDomain;
  overviewCategory: 'Nutrition' | 'Physical Health' | 'Mental Wellness' | 'Sleep Health' | 'Disease Prevention' | 'General Healthcare';
  shortExplanation: string;
  importantFacts: string[];
  preventionTips: string[];
  healthyPractices: string[];
  whenToSeekHelp: string[];
  readTime: string;
}

export interface TrackedAnalytics {
  chatSessions: number;
  questionsAnswered: number;
  symptomChecks: number;
  topicsExplored: string[];
  categoryCounts: Record<KnowledgeDomain, number>;
  dailyActivity: Array<{ date: string; label: string; interactions: number }>;
  lastTrace: AgentTrace | null;
  lastCategory: KnowledgeDomain | null;
}
