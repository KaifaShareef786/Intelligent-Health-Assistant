import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  MessageSquareHeart,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { useHealthAgent } from '../../context/HealthAgentContext';
import { HEALTH_TOPICS, KNOWLEDGE_DOMAINS } from '../../data/healthKnowledge';

export function LibraryView() {
  const { selectedTopicId, openTopic, sendChatMessage } = useHealthAgent();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return HEALTH_TOPICS.filter((topic) => {
      const matchesCat =
        selectedCategory === 'All' || topic.category === selectedCategory;
      const matchesSearch =
        !q ||
        topic.title.toLowerCase().includes(q) ||
        topic.shortExplanation.toLowerCase().includes(q) ||
        topic.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const activeTopic =
    filteredTopics.find((t) => t.id === selectedTopicId) ??
    filteredTopics[0] ??
    HEALTH_TOPICS[0];

  const categoriesWithTopics = [
    'All',
    ...KNOWLEDGE_DOMAINS.filter((d) =>
      HEALTH_TOPICS.some((t) => t.category === d)
    ),
  ];

  return (
    <div className="space-y-6">
      {/* Search & Filter Controls */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-[#0B1F3A]">
              Searchable Health Awareness Library
            </h2>
            <p className="text-xs text-slate-500">
              {HEALTH_TOPICS.length} curated preventive guides across key wellness domains
            </p>
          </div>

          <div className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search topics (e.g. sleep, hydration, fever)..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-1.5">
          {categoriesWithTopics.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-[#0B1F3A] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70 hover:text-[#0B1F3A]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Master-Detail Reader Layout */}
      {filteredTopics.length === 0 ? (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-10 text-center">
          <BookOpen className="mx-auto h-8 w-8 text-slate-400" />
          <p className="mt-3 font-display text-base font-semibold text-[#0B1F3A]">
            No matching topics found
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Try clearing your search filter or ask HealthSphere AI Assistant directly.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            className="mt-4 rounded-xl bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F766E]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Topic Index */}
          <aside className="space-y-2 lg:col-span-4">
            {filteredTopics.map((topic) => {
              const isSelected = activeTopic.id === topic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => openTopic(topic.id)}
                  className={`w-full rounded-2xl border p-4 text-left transition-colors ${
                    isSelected
                      ? 'border-[#0D9488] bg-white ring-1 ring-[#0D9488]/30'
                      : 'border-slate-200/80 bg-white/80 hover:border-sky-300 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-medium text-teal-700">{topic.category}</span>
                    <span className="font-mono-tabular">{topic.readTime}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-sm font-semibold text-[#0B1F3A]">
                    {topic.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {topic.shortExplanation}
                  </p>
                </button>
              );
            })}
          </aside>

          {/* Topic Detail Article */}
          <article className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 space-y-6 lg:col-span-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-teal-700">{activeTopic.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeTopic.overviewCategory}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular">{activeTopic.readTime}</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#0B1F3A]">
                  {activeTopic.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {activeTopic.shortExplanation}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  sendChatMessage(
                    `Can you explain more practical tips about "${activeTopic.title}"?`,
                    {
                      mode: 'module',
                      moduleContext: `Health Awareness Library: ${activeTopic.title}`,
                      navigateToChat: true,
                    }
                  )
                }
                className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#0F766E] whitespace-nowrap shrink-0"
              >
                <MessageSquareHeart className="h-4 w-4" />
                <span>Ask AI About This Topic</span>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-2.5">
                <h4 className="font-display text-sm font-semibold text-[#0B1F3A] flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-teal-600" />
                  <span>Important Facts</span>
                </h4>
                <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5 leading-relaxed">
                  {activeTopic.importantFacts.map((fact) => (
                    <li key={fact}>{fact}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <h4 className="font-display text-sm font-semibold text-[#0B1F3A] flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-teal-600" />
                  <span>Prevention Tips</span>
                </h4>
                <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5 leading-relaxed">
                  {activeTopic.preventionTips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-5 space-y-2.5">
              <h4 className="font-display text-sm font-semibold text-[#0B1F3A] flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-teal-600" />
                <span>Healthy Practices</span>
              </h4>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {activeTopic.healthyPractices.map((practice) => (
                  <div
                    key={practice}
                    className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 text-xs leading-relaxed text-slate-700"
                  >
                    {practice}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 space-y-2">
              <h4 className="font-display text-sm font-semibold text-amber-950 flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-amber-700" />
                <span>When to Seek Professional Medical Help</span>
              </h4>
              <ul className="space-y-1.5 text-xs text-amber-900 list-disc pl-5 leading-relaxed">
                {activeTopic.whenToSeekHelp.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      )}
    </div>
  );
}
