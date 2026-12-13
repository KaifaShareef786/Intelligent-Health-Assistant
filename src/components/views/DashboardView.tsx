import React from 'react';
import {
  Activity,
  ArrowRight,
  BarChart3,
  BookOpen,
  Brain,
  CheckCircle2,
  Cpu,
  Dumbbell,
  HeartPulse,
  MessageSquareHeart,
  Moon,
  ShieldCheck,
  Stethoscope,
  Utensils,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useHealthAgent } from '../../context/HealthAgentContext';
import {
  DEMO_BASELINE_TREND,
  HEALTH_TOPICS,
  KNOWLEDGE_DOMAINS,
  OVERVIEW_PILLARS,
} from '../../data/healthKnowledge';

const PILLAR_ICONS = {
  Nutrition: Utensils,
  'Physical Health': Dumbbell,
  'Mental Wellness': Brain,
  'Sleep Health': Moon,
  'Disease Prevention': ShieldCheck,
  'General Healthcare': HeartPulse,
};

export function DashboardView() {
  const {
    setActiveSection,
    analytics,
    totalTopicsCount,
    totalCategoriesCount,
  } = useHealthAgent();

  const todayFormatted = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  // Real topic distribution from curated library
  const libraryDistributionData = KNOWLEDGE_DOMAINS.map((domain) => ({
    name: domain.replace(' Awareness', '').replace(' Healthcare', ''),
    topics: HEALTH_TOPICS.filter((t) => t.category === domain).length,
    liveQuestions: analytics.categoryCounts[domain] ?? 0,
  }));

  // Combine sample baseline with today's real tracked interactions (clearly labeled)
  const todayCount =
    analytics.dailyActivity[analytics.dailyActivity.length - 1]?.interactions ?? 0;
  const activityChartData = DEMO_BASELINE_TREND.map((item, idx) => ({
    day: item.day,
    sampleBaseline: item.baselineInteractions,
    liveSession: idx === DEMO_BASELINE_TREND.length - 1 ? todayCount : 0,
  }));

  const stats = [
    {
      label: 'Total Health Topics',
      value: totalTopicsCount,
      detail: `${analytics.topicsExplored.length} explored in library`,
      icon: BookOpen,
    },
    {
      label: 'Health Awareness Categories',
      value: totalCategoriesCount,
      detail: 'Organized knowledge domains',
      icon: Activity,
    },
    {
      label: 'Chat Sessions',
      value: analytics.chatSessions,
      detail: 'Active & cleared sessions',
      icon: MessageSquareHeart,
    },
    {
      label: 'Questions Answered',
      value: analytics.questionsAnswered,
      detail: 'Real responses by central agent',
      icon: CheckCircle2,
    },
  ];

  const quickActions = [
    {
      label: 'Ask AI Assistant',
      description: 'Real-time bilingual health Q&A',
      icon: MessageSquareHeart,
      action: () => setActiveSection('chatbot'),
      primary: true,
    },
    {
      label: 'Explore Health Topics',
      description: 'Searchable awareness guides',
      icon: BookOpen,
      action: () => setActiveSection('library'),
    },
    {
      label: 'Check Symptom Awareness',
      description: 'Educational triage & red flags',
      icon: Stethoscope,
      action: () => setActiveSection('symptoms'),
    },
    {
      label: 'Learn Healthy Habits',
      description: 'Nutrition, fitness & sleep tools',
      icon: Utensils,
      action: () => setActiveSection('nutrition'),
    },
    {
      label: 'View Health Analytics',
      description: 'Live session & topic metrics',
      icon: BarChart3,
      action: () => setActiveSection('analytics'),
    },
  ];

  return (
    <div className="space-y-8">
      {/* A. Welcome Section */}
      <section className="overflow-hidden rounded-2xl border border-sky-200/80 bg-white">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                <span className="text-teal-700 font-semibold">HealthSphere AI</span>
                <span aria-hidden="true">·</span>
                <span>AI Health Awareness Assistant</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular">{todayFormatted}</span>
              </div>

              <h2 className="mt-3 max-w-2xl font-display text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl text-balance">
                Preventive health clarity powered by one unified AI awareness agent.
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Welcome to HealthSphere AI, an individual academic healthcare technology project.
                Explore evidence-aligned preventive education across nutrition, physical activity,
                sleep, mental wellness, and symptom literacy—all connected to a single Gemini-powered
                assistant in English and Urdu.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setActiveSection('chatbot')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0F766E] whitespace-nowrap shrink-0"
              >
                <MessageSquareHeart className="h-4 w-4" />
                <span>Open AI Health Chatbot</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveSection('agent-intelligence')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <Cpu className="h-4 w-4 text-teal-600" />
                <span>Inspect Agent Architecture</span>
              </button>
            </div>
          </div>

          <div className="relative min-h-[220px] bg-sky-50 lg:col-span-5">
            <img
              src="/src/assets/images/healthsphere_hero_visual_1797088889986.jpg"
              alt="Clean scientific illustration of preventive healthcare and digital health awareness"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* B. Statistics Cards (Real Application Data) */}
      <section aria-label="Application Statistics">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-slate-500">{stat.label}</span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-50 text-[#0B1F3A]">
                    <Icon className="h-4 w-4 text-teal-600" />
                  </div>
                </div>
                <div className="mt-4">
                  <p className="font-mono-tabular text-3xl font-semibold tracking-tight text-[#0B1F3A]">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{stat.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* E. Quick Actions */}
      <section aria-label="Quick Actions">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-display text-lg font-semibold text-[#0B1F3A]">
            Quick Actions
          </h3>
          <span className="text-xs text-slate-500">
            All modules route through one central agent
          </span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {quickActions.map((qa) => {
            const Icon = qa.icon;
            return (
              <button
                key={qa.label}
                type="button"
                onClick={qa.action}
                className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition-colors ${
                  qa.primary
                    ? 'border-[#0D9488] bg-[#0B1F3A] text-white hover:bg-[#112C50]'
                    : 'border-slate-200/80 bg-white text-[#0B1F3A] hover:border-sky-300 hover:bg-sky-50/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Icon
                    className={`h-5 w-5 ${
                      qa.primary ? 'text-teal-300' : 'text-teal-600'
                    }`}
                  />
                  <ArrowRight
                    className={`h-4 w-4 transition-transform group-hover:translate-x-0.5 ${
                      qa.primary ? 'text-teal-300' : 'text-slate-400'
                    }`}
                  />
                </div>
                <div className="mt-4">
                  <p className="text-sm font-semibold whitespace-nowrap truncate">
                    {qa.label}
                  </p>
                  <p
                    className={`mt-0.5 text-xs ${
                      qa.primary ? 'text-sky-100/80' : 'text-slate-500'
                    }`}
                  >
                    {qa.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* C. Health Awareness Overview */}
      <section aria-label="Health Awareness Overview">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h3 className="font-display text-lg font-semibold text-[#0B1F3A]">
              Health Awareness Overview
            </h3>
            <p className="text-xs text-slate-500">
              Six core educational pillars integrated into the HealthSphere AI knowledge base
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActiveSection('library')}
            className="text-xs font-semibold text-teal-700 hover:text-teal-800 whitespace-nowrap"
          >
            Browse Full Library
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {OVERVIEW_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.title];
            const topicCount = HEALTH_TOPICS.filter(
              (t) => t.overviewCategory === pillar.title
            ).length;
            return (
              <button
                key={pillar.title}
                type="button"
                onClick={() => setActiveSection(pillar.targetSection)}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 text-left transition-colors hover:border-teal-300 hover:bg-sky-50/30"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-teal-700">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h4 className="font-display text-base font-semibold text-[#0B1F3A]">
                        {pillar.title}
                      </h4>
                    </div>
                    <span className="font-mono-tabular text-xs text-slate-500">
                      {topicCount} guides
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {pillar.summary}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
                  <span>{pillar.keyFocus}</span>
                  <span className="font-medium text-teal-700">Open</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* D. Health Analytics Preview */}
      <section aria-label="Health Analytics Preview" className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Topic Distribution Chart */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
                Health Awareness Topic Distribution
              </h3>
              <p className="text-xs text-slate-500">
                Real library coverage & tracked live questions per domain
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveSection('analytics')}
              className="text-xs font-semibold text-teal-700 hover:text-teal-800 whitespace-nowrap"
            >
              Full Analytics
            </button>
          </div>

          <div className="mt-5 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={libraryDistributionData}
                margin={{ top: 8, right: 8, left: -18, bottom: 24 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 10, fill: '#475569' }}
                  angle={-25}
                  textAnchor="end"
                  interval={0}
                  height={48}
                />
                <YAxis tick={{ fontSize: 11, fill: '#475569' }} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #CBD5E1',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="topics" name="Curated Guides (Live)" radius={[6, 6, 0, 0]}>
                  {libraryDistributionData.map((_, idx) => (
                    <Cell
                      key={idx}
                      fill={idx % 2 === 0 ? '#0B1F3A' : '#0D9488'}
                    />
                  ))}
                </Bar>
                <Bar
                  dataKey="liveQuestions"
                  name="Questions Answered (Live)"
                  fill="#38BDF8"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Health Education Activity Chart */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
                Health Education Activity
              </h3>
              <p className="text-xs text-slate-500">
                Sample demonstration weekly baseline vs. today’s live tracked interactions
              </p>
            </div>
            <span className="text-xs font-medium text-slate-500">
              Sample Baseline + Live Today
            </span>
          </div>

          <div className="mt-5 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={activityChartData}
                margin={{ top: 8, right: 8, left: -18, bottom: 8 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#475569' }} />
                <YAxis tick={{ fontSize: 11, fill: '#475569' }} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #CBD5E1',
                    fontSize: '12px',
                  }}
                />
                <Bar
                  dataKey="sampleBaseline"
                  name="Sample Demonstration Baseline"
                  fill="#BFDBFE"
                  radius={[6, 6, 0, 0]}
                />
                <Bar
                  dataKey="liveSession"
                  name="Your Live Interactions Today"
                  fill="#0D9488"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </div>
  );
}
