# HealthSphere AI — AI Health Awareness Assistant

**HealthSphere AI** is an individual academic AI healthcare web application featuring **one unified central AI Health Awareness Agent** connected across an interactive React dashboard, bilingual chatbot (English & Urdu), symptom awareness analyzer, preventive health modules, searchable educational library, and live analytics.

> **Educational Disclaimer:** HealthSphere AI is designed strictly for preventive health education and general awareness. It does **not** diagnose diseases, prescribe medications, recommend dosages, or replace a qualified healthcare professional. For medical emergencies, contact your local emergency services immediately.

---

## Key Features

- **Single Central AI Health Awareness Agent (`server/healthAgent.ts`)**
  - Governed by the **Gartner Six AI Agent Capability Dimensions**: **Perception**, **Decisioning**, **Actioning**, **Agency**, **Adaptability**, and **Knowledge**.
  - Enforces non-diagnostic medical safety boundaries and detects urgent red-flag warning signs.
  - Supports **English and Urdu (اردو)** with automatic language detection, session context continuity, clickable follow-up prompts, and expandable 6-dimension reasoning traces.
- **Professional Integrated Workspace (11 Sections)**
  1. **Dashboard**: Welcome hero, real tracked application statistics, 6 health awareness overview pillars, Recharts analytics previews, and quick actions.
  2. **AI Health Chatbot (`HealthSphere AI Assistant`)**: Conversational Q&A with suggested English/Urdu prompts, concise/detailed response depth toggle, clear chat, and linked library guides.
  3. **Health Awareness Library**: Searchable, category-filtered educational guides covering facts, prevention tips, healthy habits, and when to seek medical help.
  4. **Symptom Awareness**: Interactive symptom selector and context input connected directly to the central agent for non-diagnostic triage and warning-sign awareness.
  5. **Nutrition & Diet**: Interactive Balanced Plate guide, Hydration Awareness Estimator, healthy eating checklist, and inline AI Q&A.
  6. **Fitness & Exercise**: Weekly Movement Goal Estimator, walking benefits, sustainable movement habits, and inline AI Q&A.
  7. **Mental Wellness**: Interactive 4-4-6 paced breathing relaxation timer, sleep hygiene & stress pillars, and non-clinical support resources.
  8. **Preventive Healthcare**: Hygiene, routine checkups, first-aid readiness, seasonal safety, and an interactive preparedness checklist.
  9. **Health Analytics**: Interactive Recharts visualizations combining real session-tracked counts (library guides, questions answered, category breakdown) with clearly labeled sample demonstration baselines.
  10. **Agent Intelligence**: Visual flow diagram (`User Input → Perception → Decisioning → Actioning → AI Response` supported by Adaptability & Knowledge), six Gartner capability cards, live execution trace, and 10 knowledge domains.
  11. **About Project**: Academic overview, single-agent architecture summary, and medical safety principles.

---

## Technologies Used

- **Frontend**: React 19, TypeScript, Vite 8, Tailwind CSS v4, Lucide React, Recharts
- **Backend**: Node.js (`>= 22.18.0`), Express 4, `dotenv`, `tsx`
- **AI Engine**: Google Gemini API (`@google/genai` SDK using `gemini-4-hydrogen` with structured JSON schema output on the server)
- **Containerization**: Docker (`Dockerfile` included)

---

## Project Structure

```text
healthsphere-ai/
├── .env.example                 # Environment variable template (no real secrets)
├── .gitignore                   # Excludes node_modules, dist, .env*, IDE caches
├── Dockerfile                   # Production container build for Cloud Run / Render / Railway
├── index.html                   # HTML entry point & Google Fonts configuration
├── metadata.json                # Application metadata & capabilities
├── package.json                 # Dependencies, scripts, and Node engine config
├── README.md                    # Documentation, setup, and deployment guide
├── server.ts                    # Local/Docker Express server + static serving
├── tsconfig.json                # TypeScript compiler configuration
├── vercel.json                  # Vercel SPA routing + serverless timeout config
├── vite.config.ts               # Vite bundler & static asset copy configuration
├── api/
│   ├── health.ts                # Vercel serverless healthcheck endpoint (/api/health)
│   └── agent/
│       └── respond.ts           # Vercel serverless endpoint (/api/agent/respond)
├── server/
│   └── healthAgent.ts           # Single central HealthSphere AI agent logic & safety schema
└── src/
    ├── App.tsx                  # Root workspace layout & section router
    ├── index.css                # Tailwind v4 global styles & typography rules
    ├── main.tsx                 # React DOM bootstrap
    ├── assets/images/           # Generated scientific & architectural illustrations
    ├── components/
    │   ├── AgentInlineAsk.tsx   # Reusable inline ask-the-agent widget for modules
    │   ├── Sidebar.tsx          # Responsive navigation sidebar (11 sections)
    │   ├── TopBar.tsx           # Contextual header, EN/Urdu switch, primary CTA
    │   └── views/
    │       ├── AboutView.tsx
    │       ├── AgentIntelligenceView.tsx
    │       ├── AnalyticsView.tsx
    │       ├── ChatbotView.tsx
    │       ├── DashboardView.tsx
    │       ├── FitnessView.tsx
    │       ├── LibraryView.tsx
    │       ├── MentalWellnessView.tsx
    │       ├── NutritionView.tsx
    │       ├── PreventiveView.tsx
    │       └── SymptomAwarenessView.tsx
    ├── context/
    │   └── HealthAgentContext.tsx # Unified client state & privacy-safe local metrics
    ├── data/
    │   └── healthKnowledge.ts   # Curated guides, Gartner capabilities, Urdu/EN prompts
    └── types/
        └── health.ts            # Shared TypeScript interfaces
```

---

## Local Installation & Running

### Prerequisites
- **Node.js `>= 22.18.0`** (uses native Node TypeScript execution for `npm start`)
- **npm** (or **bun**)
- A **Google Gemini API Key**

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/healthsphere-ai.git
   cd healthsphere-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Copy `.env.example` to `.env` and add your Gemini API key (never commit `.env` to GitHub):
   ```bash
   cp .env.example .env
   ```
   Edit `.env`:
   ```env
   GEMINI_API_KEY="your_actual_gemini_api_key"
   APP_URL="http://localhost:3000"
   ```

4. **Run in development mode**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`.

5. **Type-check and build for production**
   ```bash
   npm run lint
   npm run build
   npm start
   ```

---

## Uploading to GitHub

1. Verify `.env` is **not** staged (`git status` should never show `.env`).
2. Initialize and push:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: HealthSphere AI — AI Health Awareness Assistant"
   git branch -M main
   git remote add origin https://github.com/<your-username>/healthsphere-ai.git
   git push -u origin main
   ```

---

## Deployment Options

HealthSphere AI supports **both** Vercel Serverless Functions (`/api/*`) and traditional Node/Docker servers (`server.ts`), keeping `GEMINI_API_KEY` strictly on the server side.

### Option 1: Vercel (Serverless Functions + Vite SPA)
1. Push your updated repository (including `vercel.json`, `api/health.ts`, and `api/agent/respond.ts`) to GitHub.
2. Import the repository in **Vercel** (`Add New... → Project`).
3. Keep the framework settings (auto-detected from `vercel.json`):
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Open **Project Settings → Environment Variables** and add:
   - **Name**: `GEMINI_API_KEY`
   - **Value**: your Google Gemini API key (never prefix with `VITE_`)
   - **Environments**: Production, Preview, and Development
5. Trigger a **Redeploy** so the serverless functions pick up `GEMINI_API_KEY`.
6. Verify deployment:
   - Visit `https://<your-app>.vercel.app/api/health` — it should return `{"status":"ok","service":"HealthSphere AI","runtime":"vercel-serverless","geminiConfigured":true}`.
   - Open **AI Health Chatbot** or **Symptom Awareness** and send a question.

### Option 2: Render / Railway (Node.js Server)
1. Connect your GitHub repository in Render or Railway.
2. Set **Build Command**: `npm install && npm run build`
3. Set **Start Command**: `npm start`
4. Add Environment Variable in the dashboard:
   - `GEMINI_API_KEY` = your Gemini API key
   - `NODE_ENV` = `production`

### Option 3: Google Cloud Run / Docker
1. Build and run using the included `Dockerfile`:
   ```bash
   docker build -t healthsphere-ai .
   docker run -p 3000:3000 -e GEMINI_API_KEY="your_key" healthsphere-ai
   ```
2. Or deploy directly from GitHub via Cloud Run continuous deployment using the `Dockerfile`.

---

## Streamlit Compatibility & Alternatives

- **Technical Compatibility Note**: Streamlit Community Cloud runs **Python (`streamlit`)** apps (`streamlit_app.py` + `requirements.txt`), whereas HealthSphere AI is built with **React 19 + TypeScript + Vite + Recharts + Express**. Therefore, Streamlit Community Cloud cannot directly execute this Node.js/React codebase natively.
- **Recommended Path**: Host this repository on **Render**, **Railway**, or **Google Cloud Run** using the included `package.json` and `Dockerfile` so you retain the complete React dashboard, Recharts visualizations, and single TypeScript agent intact.
- **If a Streamlit Entry Point Is Required for Academic Submission**:
  1. Deploy the Node/React app to Render/Cloud Run (e.g., `https://healthsphere-ai.onrender.com`).
  2. You can embed the live deployed app in a lightweight Streamlit wrapper (`st.components.v1.iframe(url, height=900, scrolling=True)`) **or** create a separate Python-only port using `streamlit` + `google-genai` reproducing the `HealthSphereAgent` system prompt and 6-dimension JSON schema from `server/healthAgent.ts`.

---

## Security & Privacy Notes

- `GEMINI_API_KEY` is read exclusively on the server (`process.env.GEMINI_API_KEY`) and is never bundled into frontend JavaScript.
- `.gitignore` excludes `.env*` files while preserving `.env.example`.
- Chat transcripts exist only in browser session memory; only non-sensitive aggregate counts (topic views and category counts) are saved in `localStorage`.
