import React from 'react';
import {
  Activity,
  Apple,
  BarChart3,
  BookOpen,
  Brain,
  Cpu,
  Dumbbell,
  Info,
  LayoutDashboard,
  MessageSquareHeart,
  ShieldCheck,
  Stethoscope,
  X,
} from 'lucide-react';
import { useHealthAgent } from '../context/HealthAgentContext';
import type { AppSectionId } from '../types/health';

interface NavItem {
  id: AppSectionId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_GROUPS: Array<{ heading: string; items: NavItem[] }> = [
  {
    heading: 'Core Workspace',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'chatbot', label: 'AI Health Chatbot', icon: MessageSquareHeart },
      { id: 'library', label: 'Health Awareness', icon: BookOpen },
      { id: 'symptoms', label: 'Symptom Awareness', icon: Stethoscope },
    ],
  },
  {
    heading: 'Wellness Modules',
    items: [
      { id: 'nutrition', label: 'Nutrition & Diet', icon: Apple },
      { id: 'fitness', label: 'Fitness & Exercise', icon: Dumbbell },
      { id: 'mental-wellness', label: 'Mental Wellness', icon: Brain },
      { id: 'preventive', label: 'Preventive Healthcare', icon: ShieldCheck },
    ],
  },
  {
    heading: 'Intelligence & Insights',
    items: [
      { id: 'analytics', label: 'Health Analytics', icon: BarChart3 },
      { id: 'agent-intelligence', label: 'Agent Intelligence', icon: Cpu },
      { id: 'about', label: 'About Project', icon: Info },
    ],
  },
];

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({ mobileOpen, onCloseMobile }: SidebarProps) {
  const { activeSection, setActiveSection } = useHealthAgent();

  const handleSelect = (id: AppSectionId) => {
    setActiveSection(id);
    onCloseMobile();
  };

  const navContent = (
    <div className="flex h-full flex-col bg-[#0B1F3A] text-slate-100">
      {/* Brand Header */}
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
        <button
          type="button"
          onClick={() => handleSelect('dashboard')}
          className="flex items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 rounded-lg"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-500/20 text-teal-300 ring-1 ring-teal-400/30">
            <Activity className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <span className="font-display block text-base font-bold tracking-tight text-white whitespace-nowrap">
              HealthSphere AI
            </span>
            <span className="block text-[11px] text-sky-200/75 whitespace-nowrap">
              AI Health Awareness Assistant
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="rounded-lg p-2 text-slate-300 hover:bg-white/10 hover:text-white lg:hidden"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation Sections */}
      <nav aria-label="Primary Navigation" className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {NAV_GROUPS.map((group) => (
          <div key={group.heading}>
            <p className="px-3 pb-2 text-[11px] font-medium tracking-wide text-sky-200/60">
              {group.heading}
            </p>
            <ul className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleSelect(item.id)}
                      className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${
                        isActive
                          ? 'bg-teal-500/20 text-white ring-1 ring-teal-400/40'
                          : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 shrink-0 transition-colors ${
                          isActive
                            ? 'text-teal-300'
                            : 'text-slate-400 group-hover:text-sky-200'
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Educational Safety Note */}
      <div className="border-t border-white/10 p-4">
        <div className="rounded-xl bg-white/5 p-3.5 text-xs text-slate-300">
          <p className="font-semibold text-white">Educational Guidance Only</p>
          <p className="mt-1 leading-relaxed text-slate-300/85">
            One central AI agent for preventive awareness. Not a medical diagnosis or prescription tool.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-64">
        {navContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full w-72 max-w-[85vw] shadow-2xl">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
}
