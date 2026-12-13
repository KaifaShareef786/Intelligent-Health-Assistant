import React from 'react';
import { BarChart3, RotateCcw } from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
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
} from '../../data/healthKnowledge';

const CHART_COLORS = [
  '#0B1F3A',
  '#0D9488',
  '#0284C7',
  '#14B8A6',
  '#1E3A8A',
  '#0F766E',
  '#38BDF8',
  '#334155',
  '#0EA5E9',
  '#2DD4BF',
];

export function AnalyticsView() {
  const {
    analytics,
    resetAnalytics,
    totalTopicsCount,
    totalCategoriesCount,
    setActiveSection,
  } = useHealthAgent();

  // Real library distribution + real live question counts
  const categoryData = KNOWLEDGE_DOMAINS.map((domain) => ({
    domain: domain.replace(' Awareness', '').replace(' Healthcare', ''),
    fullDomain: domain,
    libraryGuides: HEALTH_TOPICS.filter((t) => t.category === domain).length,
    liveQuestions: analytics.categoryCounts[domain] ?? 0,
  }));

  // Question category pie data: real if user has asked questions, else shows clear empty/sample state
  const liveQuestionSlices = categoryData
    .filter((d) => d.liveQuestions > 0)
    .map((d) => ({
      name: d.domain,
      value: d.liveQuestions,
    }));

  const hasLiveQuestions = liveQuestionSlices.length > 0;

  // Engagement summary (real application data)
  const engagementData = [
    { metric: 'Topics Explored', count: analytics.topicsExplored.length },
    { metric: 'Chat Sessions', count: analytics.chatSessions },
    { metric: 'Questions Answered', count: analytics.questionsAnswered },
    { metric: 'Symptom Reviews', count: analytics.symptomChecks },
  ];

  // Trend chart combining clearly labeled Sample Baseline + today's live tracked count
  const todayInteractions =
    analytics.dailyActivity[analytics.dailyActivity.length - 1]?.interactions ?? 0;

  const trendData = DEMO_BASELINE_TREND.map((item, idx) => ({
    day: item.day,
    sampleBaseline: item.baselineInteractions,
    liveTracked: idx === DEMO_BASELINE_TREND.length - 1 ? todayInteractions : 0,
  }));

  return (
    <div className="space-y-6">
      {/* Header & Data Transparency Bar */}
      <section className="flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-teal-700">
            <BarChart3 className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#0B1F3A]">
              Health Awareness Analytics
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Live tracked interaction counts stored locally in your browser (no private medical
              records stored). Demonstration baseline curves are explicitly labeled.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={resetAnalytics}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Session Metrics</span>
        </button>
      </section>

      {/* Summary KPI Row */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Curated Library Coverage</p>
          <p className="mt-2 font-mono-tabular text-2xl font-bold text-[#0B1F3A]">
            {totalTopicsCount} Topics
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Across {totalCategoriesCount} domains
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Questions Answered (Live)</p>
          <p className="mt-2 font-mono-tabular text-2xl font-bold text-[#0B1F3A]">
            {analytics.questionsAnswered}
          </p>
          <p className="mt-1 text-xs text-slate-500">Real central agent replies</p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Topics Explored (Live)</p>
          <p className="mt-2 font-mono-tabular text-2xl font-bold text-[#0B1F3A]">
            {analytics.topicsExplored.length} / {totalTopicsCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">Library articles opened</p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Symptom Reviews (Live)</p>
          <p className="mt-2 font-mono-tabular text-2xl font-bold text-[#0B1F3A]">
            {analytics.symptomChecks}
          </p>
          <p className="mt-1 text-xs text-slate-500">Educational safety checks</p>
        </div>
      </section>

      {/* Chart Grid 1: Topic Distribution & Question Categories */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
                Health Topic Distribution & Category Interactions
              </h3>
              <p className="text-xs text-slate-500">
                Real library topic count vs. live questions answered per category
              </p>
            </div>
            <span className="text-xs font-medium text-teal-700">Live App Data</span>
          </div>

          <div className="mt-5 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={categoryData}
                margin={{ top: 10, right: 10, left: -18, bottom: 32 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis
                  dataKey="domain"
                  tick={{ fontSize: 10, fill: '#475569' }}
                  angle={-25}
                  textAnchor="end"
                  interval={0}
                  height={56}
                />
                <YAxis tick={{ fontSize: 11, fill: '#475569' }} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #CBD5E1',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar
                  dataKey="libraryGuides"
                  name="Curated Guides"
                  fill="#0B1F3A"
                  radius={[5, 5, 0, 0]}
                />
                <Bar
                  dataKey="liveQuestions"
                  name="Your Live Questions"
                  fill="#0D9488"
                  radius={[5, 5, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 lg:col-span-5 flex flex-col">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
                Chatbot Question Categories
              </h3>
              <p className="text-xs text-slate-500">
                Breakdown of your real inquiries by Knowledge Domain
              </p>
            </div>
            <span className="text-xs font-medium text-teal-700">Live App Data</span>
          </div>

          {hasLiveQuestions ? (
            <div className="mt-4 h-72 w-full flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={liveQuestionSlices}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="48%"
                    innerRadius={52}
                    outerRadius={88}
                    paddingAngle={3}
                  >
                    {liveQuestionSlices.map((_, index) => (
                      <Cell
                        key={index}
                        fill={CHART_COLORS[index % CHART_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      borderRadius: '12px',
                      border: '1px solid #CBD5E1',
                      fontSize: '12px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="my-auto flex flex-col items-center justify-center py-12 text-center">
              <p className="font-display text-sm font-semibold text-[#0B1F3A]">
                No Chatbot Questions Tracked Yet
              </p>
              <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-slate-500">
                Ask HealthSphere AI Assistant a question to see real-time domain classification
                populate this chart automatically.
              </p>
              <button
                type="button"
                onClick={() => setActiveSection('chatbot')}
                className="mt-4 rounded-xl bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F766E]"
              >
                Ask First Question
              </button>
            </div>
          )}
        </section>
      </div>

      {/* Chart Grid 2: Interaction Trends & Health Awareness Engagement */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
                Weekly Interaction Trend
              </h3>
              <p className="text-xs text-slate-500">
                Illustrative Sample Baseline compared with your Live Tracked Activity today
              </p>
            </div>
            <span className="text-xs font-medium text-slate-500">
              Sample Baseline + Live Today
            </span>
          </div>

          <div className="mt-5 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={trendData}
                margin={{ top: 10, right: 10, left: -18, bottom: 8 }}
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
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Area
                  type="monotone"
                  dataKey="sampleBaseline"
                  name="Sample Demonstration Baseline"
                  stroke="#38BDF8"
                  fill="#E0F2FE"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="liveTracked"
                  name="Live Session Interactions (Today)"
                  stroke="#0D9488"
                  fill="#CCFBF1"
                  strokeWidth={2.5}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
                Health Awareness Engagement
              </h3>
              <p className="text-xs text-slate-500">
                Real module & library engagement recorded this browser session
              </p>
            </div>
            <span className="text-xs font-medium text-teal-700">Live App Data</span>
          </div>

          <div className="mt-5 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={engagementData}
                layout="vertical"
                margin={{ top: 4, right: 16, left: 20, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fill: '#475569' }} allowDecimals={false} />
                <YAxis
                  type="category"
                  dataKey="metric"
                  tick={{ fontSize: 11, fill: '#0B1F3A' }}
                  width={120}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #CBD5E1',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="count" name="Recorded Count" fill="#0B1F3A" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
    </div>
  );
}
