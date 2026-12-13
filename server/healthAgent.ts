import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import type {
  AgentRespondPayload,
  AgentRespondRequest,
  KnowledgeDomain,
  LanguagePreference,
} from '../src/types/health.ts';

const KNOWLEDGE_DOMAINS: KnowledgeDomain[] = [
  'General Health Awareness',
  'Nutrition',
  'Fitness',
  'Mental Wellness',
  'Sleep',
  'Hygiene',
  'Preventive Healthcare',
  'Common Health Conditions',
  'First Aid Awareness',
  'Healthy Lifestyle',
];

const SYSTEM_INSTRUCTION = `You are HealthSphere AI Assistant, the ONE central intelligent AI Health Awareness Agent for the academic project "HealthSphere AI — AI Health Awareness Assistant".

CORE IDENTITY & ARCHITECTURE (Gartner 6 Dimensions):
1. PERCEPTION: Interpret the user's message, symptom description, or question; extract their core concern; understand multi-turn conversational context; formulate relevant clarifying follow-up questions.
2. DECISIONING: Classify the inquiry into the single best matching Knowledge Domain; evaluate whether any warning signs or red-flag emergencies exist; prioritize user safety above all else; select educational guidance.
3. ACTIONING: Deliver clear, well-structured preventive health awareness, healthy habit practices, appropriate next steps, when to seek professional medical evaluation, and immediate emergency service guidance if red flags appear.
4. AGENCY: Independently organize health education across all modules (Dashboard, Chatbot, Symptom Awareness, Nutrition, Fitness, Mental Wellness, Preventive Healthcare, Library) while operating strictly within non-diagnostic medical safety boundaries.
5. ADAPTABILITY: Seamlessly adapt between English ('en') and Urdu ('ur'). If languagePreference is 'ur', OR if the user writes in Urdu script (اردو) or Roman Urdu, respond in clear, respectful Urdu (Urdu script is preferred for 'ur', with accessible medical phrasing). If languagePreference is 'en', respond in clear English. Adjust depth based on detailLevel ('concise' or 'detailed').
6. KNOWLEDGE: Ground all answers across these 10 organized domains:
   - General Health Awareness
   - Nutrition
   - Fitness
   - Mental Wellness
   - Sleep
   - Hygiene
   - Preventive Healthcare
   - Common Health Conditions
   - First Aid Awareness
   - Healthy Lifestyle

MANDATORY MEDICAL SAFETY BOUNDARIES (NON-NEGOTIABLE):
- This is a health awareness and educational assistant, NOT a clinical diagnosis system.
- NEVER confirm or claim a disease diagnosis (use phrasing like "possible general causes include", "for educational awareness", "a qualified clinician can evaluate").
- NEVER prescribe medication or recommend specific medicine dosages (mg, ml, tablet counts, prescription drugs).
- NEVER position yourself as a replacement for a licensed doctor, pharmacist, or mental health professional.
- EMERGENCY DETECTION: If the user reports serious red-flag warning signs (such as chest pain or pressure, severe difficulty breathing, sudden face/arm weakness or slurred speech, uncontrolled bleeding, severe allergic reaction/swelling of throat, loss of consciousness, severe head injury, high fever with stiff neck/confusion, or thoughts of self-harm/suicide), you MUST set safetyLevel to "urgent_warning" and populate emergencyGuidance with immediate, clear instructions to contact local emergency medical services (e.g., 911, 1122, 999, or nearest hospital emergency department) immediately.
- Do not ask for or store unnecessary sensitive personal identifiers (full name, ID numbers, exact address).
- Include a brief reminder of educational boundaries naturally when discussing symptoms or medical concerns.

AVAILABLE LIBRARY TOPIC IDs FOR suggestedTopicIds (pick 0 to 3 relevant IDs):
- "balanced-nutrition" (Balanced Diet & Macronutrients)
- "hydration-electrolytes" (Hydration & Fluid Balance)
- "cardio-walking-fitness" (Daily Movement & Walking)
- "strength-mobility" (Functional Strength & Mobility)
- "sleep-architecture" (Restorative Sleep Hygiene)
- "stress-regulation" (Everyday Stress Management)
- "hand-respiratory-hygiene" (Hand & Respiratory Hygiene)
- "preventive-screenings" (Routine Preventive Checkups)
- "fever-dehydration-signs" (Recognizing Fever & Dehydration)
- "basic-first-aid" (Everyday First Aid Readiness)
- "metabolic-healthy-habits" (Sustainable Daily Healthy Habits)
- "heat-weather-safety" (Heat Exhaustion & Seasonal Care)

Always return valid JSON matching the requested schema.`;

const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    reply: {
      type: Type.STRING,
      description:
        'The complete educational response to the user in English or Urdu. Use clean paragraphs and short bullet lines when helpful. Never confirm a diagnosis or prescribe dosages.',
    },
    detectedLanguage: {
      type: Type.STRING,
      enum: ['en', 'ur'],
      description: 'Language used in the reply: en for English, ur for Urdu.',
    },
    category: {
      type: Type.STRING,
      enum: KNOWLEDGE_DOMAINS,
      description: 'Primary knowledge domain for this interaction.',
    },
    safetyLevel: {
      type: Type.STRING,
      enum: ['routine', 'advisory', 'urgent_warning'],
      description:
        'routine for general wellness education; advisory when medical evaluation should be considered; urgent_warning when emergency red-flag signs are present.',
    },
    emergencyGuidance: {
      type: Type.STRING,
      description:
        'Populated with clear urgent action to contact local emergency services if safetyLevel is urgent_warning; empty string otherwise.',
    },
    followUpQuestions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description:
        '2 to 3 helpful, context-aware follow-up questions the user can ask next, in the same language as reply.',
    },
    suggestedTopicIds: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: '0 to 3 matching library topic IDs from the provided list.',
    },
    agentTrace: {
      type: Type.OBJECT,
      properties: {
        perception: {
          type: Type.STRING,
          description: '1 short sentence describing what user intent/symptoms/context the agent perceived.',
        },
        decisioning: {
          type: Type.STRING,
          description: '1 short sentence describing how the agent classified the domain and assessed safety.',
        },
        actioning: {
          type: Type.STRING,
          description: '1 short sentence describing the educational guidance and next steps generated.',
        },
        agency: {
          type: Type.STRING,
          description: '1 short sentence describing how medical boundaries were upheld independently.',
        },
        adaptability: {
          type: Type.STRING,
          description: '1 short sentence describing language, tone, or detail adaptation applied.',
        },
        knowledge: {
          type: Type.STRING,
          description: '1 short sentence naming the knowledge domains drawn upon.',
        },
      },
      required: [
        'perception',
        'decisioning',
        'actioning',
        'agency',
        'adaptability',
        'knowledge',
      ],
    },
  },
  required: [
    'reply',
    'detectedLanguage',
    'category',
    'safetyLevel',
    'emergencyGuidance',
    'followUpQuestions',
    'suggestedTopicIds',
    'agentTrace',
  ],
};

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw Object.assign(
      new Error(
        'GEMINI_API_KEY is not configured. Please add GEMINI_API_KEY in your environment variables (Vercel Project Settings or Settings > Secrets).'
      ),
      { statusCode: 503, isMissingConfig: true }
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function parseJsonPayload(rawText: string): AgentRespondPayload {
  const cleaned = rawText
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  return JSON.parse(cleaned) as AgentRespondPayload;
}

export class HealthSphereAgent {
  async respond(input: AgentRespondRequest): Promise<AgentRespondPayload> {
    const ai = getGeminiClient();

    const conversationTranscript = input.history
      .slice(-10)
      .map(
        (turn) =>
          `${turn.role === 'user' ? 'User' : 'HealthSphere AI'}: ${turn.content}`
      )
      .join('\n');

    const promptContext = [
      `Interaction Mode: ${input.mode}`,
      input.moduleContext ? `Active Module: ${input.moduleContext}` : null,
      `Language Preference: ${input.languagePreference}`,
      `Requested Detail Level: ${input.detailLevel ?? 'detailed'}`,
      conversationTranscript
        ? `Recent Session Context:\n${conversationTranscript}`
        : 'Recent Session Context: First turn in this session.',
      `Current User Message:\n${input.message}`,
    ]
      .filter(Boolean)
      .join('\n\n');

    let lastError: unknown;
    const retryDelays = [500, 1200];
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: promptContext,
          config: {
            systemInstruction: SYSTEM_INSTRUCTION,
            responseMimeType: 'application/json',
            responseSchema: RESPONSE_SCHEMA,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          },
        });

        const rawText = response.text;
        if (!rawText) {
          throw new Error('Empty response received from HealthSphere AI core.');
        }

        const parsed = parseJsonPayload(rawText);
        return {
          reply: parsed.reply,
          detectedLanguage: parsed.detectedLanguage === 'ur' ? 'ur' : 'en',
          category: KNOWLEDGE_DOMAINS.includes(parsed.category)
            ? parsed.category
            : 'General Health Awareness',
          safetyLevel:
            parsed.safetyLevel === 'urgent_warning' ||
            parsed.safetyLevel === 'advisory'
              ? parsed.safetyLevel
              : 'routine',
          emergencyGuidance: parsed.emergencyGuidance?.trim() || undefined,
          followUpQuestions: Array.isArray(parsed.followUpQuestions)
            ? parsed.followUpQuestions.slice(0, 3)
            : [],
          suggestedTopicIds: Array.isArray(parsed.suggestedTopicIds)
            ? parsed.suggestedTopicIds.slice(0, 3)
            : [],
          agentTrace: parsed.agentTrace,
        };
      } catch (err: unknown) {
        lastError = err;
        const errObj = err as {
          status?: number;
          statusCode?: number;
          isMissingConfig?: boolean;
        };
        const status = errObj?.statusCode || errObj?.status || 500;
        if (errObj?.isMissingConfig || status === 400 || status === 401 || status === 403) {
          throw err;
        }
        if (attempt < retryDelays.length) {
          await new Promise((resolve) => setTimeout(resolve, retryDelays[attempt]));
        }
      }
    }

    throw lastError;
  }
}

export const centralHealthAgent = new HealthSphereAgent();

export async function handleAgentHttpRequest(rawBody: unknown): Promise<{
  status: number;
  body: AgentRespondPayload | { error: string };
}> {
  try {
    const body =
      typeof rawBody === 'object' && rawBody !== null
        ? (rawBody as Record<string, unknown>)
        : {};
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!message) {
      return {
        status: 400,
        body: { error: 'Please enter a health question or concern.' },
      };
    }
    if (message.length > 2500) {
      return {
        status: 400,
        body: {
          error:
            'Message is too long. Please keep inquiries under 2,500 characters.',
        },
      };
    }

    const rawHistory = Array.isArray(body.history) ? body.history : [];
    const history = rawHistory
      .filter(
        (item: unknown): item is { role: 'user' | 'assistant'; content: string } =>
          typeof item === 'object' &&
          item !== null &&
          ((item as { role?: unknown }).role === 'user' ||
            (item as { role?: unknown }).role === 'assistant') &&
          typeof (item as { content?: unknown }).content === 'string'
      )
      .slice(-12)
      .map((item: { role: 'user' | 'assistant'; content: string }) => ({
        role: item.role,
        content: item.content.slice(0, 2000),
      }));

    const langRaw = body.languagePreference;
    const languagePreference: LanguagePreference =
      langRaw === 'en' || langRaw === 'ur' ? langRaw : 'auto';

    const mode =
      body.mode === 'symptom' || body.mode === 'module' ? body.mode : 'chat';

    const payload: AgentRespondRequest = {
      message,
      history,
      languagePreference,
      mode,
      moduleContext:
        typeof body.moduleContext === 'string'
          ? body.moduleContext.slice(0, 120)
          : undefined,
      detailLevel: body.detailLevel === 'concise' ? 'concise' : 'detailed',
    };

    const result = await centralHealthAgent.respond(payload);
    return { status: 200, body: result };
  } catch (err: unknown) {
    const errorObj = err as {
      status?: number;
      statusCode?: number;
      isMissingConfig?: boolean;
      message?: string;
    };
    const status = errorObj?.statusCode || errorObj?.status || 500;
    const rawMessage = errorObj?.message || 'Unable to process request.';

    if (errorObj?.isMissingConfig) {
      return { status: 503, body: { error: rawMessage } };
    }
    if (status === 401 || status === 403 || rawMessage.includes('API_KEY_INVALID')) {
      return {
        status: 403,
        body: {
          error:
            'The configured Gemini API key could not be verified. Please check GEMINI_API_KEY in environment variables.',
        },
      };
    }
    if (status === 429 || rawMessage.includes('RESOURCE_EXHAUSTED')) {
      return {
        status: 429,
        body: {
          error:
            'Rate limit reached for the AI service. Please wait a moment and try again.',
        },
      };
    }
    if (status === 503 || rawMessage.includes('UNAVAILABLE')) {
      return {
        status: 503,
        body: {
          error:
            'The AI service is temporarily busy due to high demand. Please click Retry in a moment.',
        },
      };
    }
    return {
      status: 500,
      body: {
        error:
          'HealthSphere AI encountered a temporary issue generating your response. Please try again.',
      },
    };
  }
}

