import React from 'react';
import { Menu, MessageSquareHeart } from 'lucide-react';
import { useHealthAgent } from '../context/HealthAgentContext';
import type { AppSectionId, LanguagePreference } from '../types/health';

const SECTION_LABELS: Record<AppSectionId, string> = {
  dashboard: 'Dashboard',
  chatbot: 'AI Health Chatbot',
  library: 'Health Awareness',
  symptoms: 'Symptom Awareness',
  nutrition: 'Nutrition & Diet',
  fitness: 'Fitness & Exercise',
  'mental-wellness': 'Mental Wellness',
  preventive: 'Preventive Healthcare',
  analytics: 'Health Analytics',
  'agent-intelligence': 'Agent Intelligence',
  about: 'About Project',
};

interface TopBarProps {
  onOpenMobileMenu: () => void;
}

export function TopBar({ onOpenMobileMenu }: TopBarProps) {
  const {
    activeSection,
    setActiveSection,
    languagePreference,
    setLanguagePreference,
  } = useHealthAgent();

  const formattedDate = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const languages: Array<{ id: LanguagePreference; label: string }> = [
    { id: 'auto', label: 'Auto' },
    { id: 'en', label: 'English' },
    { id: 'ur', label: 'اردو' },
  ];

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      {/* Zone 1: Mobile Menu + Contextual Breadcrumb */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex min-w-0 items-center gap-2 text-sm">
          <span className="hidden font-semibold text-[#0B1F3A] sm:inline whitespace-nowrap shrink-0">
            HealthSphere AI
          </span>
          <span className="hidden text-slate-300 sm:inline" aria-hidden="true">
            /
          </span>
          <h1 className="truncate font-display text-sm font-semibold text-slate-900 sm:text-base">
            {SECTION_LABELS[activeSection]}
          </h1>
        </div>
      </div>

      {/* Zone 2 & 3: Language Preference & Primary CTA */}
      <div className="flex shrink-0 items-center gap-3 sm:gap-4">
        <span className="hidden text-xs text-slate-500 xl:inline whitespace-nowrap font-mono-tabular">
          {formattedDate}
        </span>

        <div
          role="group"
          aria-label="Agent language preference"
          className="hidden sm:flex items-center gap-0.5 rounded-lg bg-slate-100 p-1"
        >
          {languages.map((lang) => (
            <button
              key={lang.id}
              type="button"
              onClick={() => setLanguagePreference(lang.id)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                languagePreference === lang.id
                  ? 'bg-white text-[#0B1F3A] shadow-xs'
                  : 'text-slate-600 hover:text-[#0B1F3A]'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setActiveSection('chatbot')}
          className="inline-flex items-center gap-2 rounded-lg bg-[#0D9488] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0F766E] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
        >
          <MessageSquareHeart className="h-4 w-4 shrink-0" />
          <span>Ask AI Assistant</span>
        </button>
      </div>
    </header>
  );
}
