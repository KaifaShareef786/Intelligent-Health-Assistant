interface VercelRequestLike {
  method?: string;
}

interface VercelResponseLike {
  status(code: number): VercelResponseLike;
  json(payload: unknown): void;
}

export default function handler(
  _req: VercelRequestLike,
  res: VercelResponseLike
) {
  return res.status(200).json({
    status: 'ok',
    service: 'HealthSphere AI',
    runtime: 'vercel-serverless',
    geminiConfigured: Boolean(
      process.env.GEMINI_API_KEY &&
        process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY'
    ),
  });
}
