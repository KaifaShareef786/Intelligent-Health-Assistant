/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { AboutView } from './components/views/AboutView';
import { AgentIntelligenceView } from './components/views/AgentIntelligenceView';
import { AnalyticsView } from './components/views/AnalyticsView';
import { ChatbotView } from './components/views/ChatbotView';
import { DashboardView } from './components/views/DashboardView';
import { FitnessView } from './components/views/FitnessView';
import { LibraryView } from './components/views/LibraryView';
import { MentalWellnessView } from './components/views/MentalWellnessView';
import { NutritionView } from './components/views/NutritionView';
import { PreventiveView } from './components/views/PreventiveView';
import { SymptomAwarenessView } from './components/views/SymptomAwarenessView';
import { HealthAgentProvider, useHealthAgent } from './context/HealthAgentContext';

function HealthSphereWorkspace() {
  const { activeSection, setActiveSection } = useHealthAgent();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return <DashboardView />;
      case 'chatbot':
        return <ChatbotView />;
      case 'library':
        return <LibraryView />;
      case 'symptoms':
        return <SymptomAwarenessView />;
      case 'nutrition':
        return <NutritionView />;
      case 'fitness':
        return <FitnessView />;
      case 'mental-wellness':
        return <MentalWellnessView />;
      case 'preventive':
        return <PreventiveView />;
      case 'analytics':
        return <AnalyticsView />;
      case 'agent-intelligence':
        return <AgentIntelligenceView />;
      case 'about':
        return <AboutView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F8FC] text-[#0B1F3A]">
      <Sidebar
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="lg:pl-64 flex min-h-screen flex-col">
        <TopBar onOpenMobileMenu={() => setMobileMenuOpen(true)} />

        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {renderSection()}
        </main>

        <footer className="border-t border-slate-200/80 bg-white px-4 py-4 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-2 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <span>
              HealthSphere AI · AI Health Awareness Assistant · Individual Academic Project
            </span>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setActiveSection('about')}
                className="hover:text-[#0B1F3A] transition-colors"
              >
                Medical Safety & About
              </button>
              <button
                type="button"
                onClick={() => setActiveSection('agent-intelligence')}
                className="hover:text-[#0B1F3A] transition-colors"
              >
                Agent Intelligence
              </button>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <HealthAgentProvider>
      <HealthSphereWorkspace />
    </HealthAgentProvider>
  );
}
