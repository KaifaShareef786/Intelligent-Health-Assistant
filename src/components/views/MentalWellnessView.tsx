import React, { useEffect, useState } from 'react';
import { AlertTriangle, Brain, Moon, Pause, Play, RotateCcw, Wind } from 'lucide-react';
import { AgentInlineAsk } from '../AgentInlineAsk';

type BreathPhase = 'Inhale' | 'Hold' | 'Exhale';

const PHASE_DURATIONS: Record<BreathPhase, number> = {
  Inhale: 4,
  Hold: 4,
  Exhale: 6,
};

export function MentalWellnessView() {
  const [isBreathing, setIsBreathing] = useState(false);
  const [phase, setPhase] = useState<BreathPhase>('Inhale');
  const [secondsLeft, setSecondsLeft] = useState(4);
  const [cyclesCompleted, setCyclesCompleted] = useState(0);

  useEffect(() => {
    if (!isBreathing) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;
        // Advance phase
        setPhase((currentPhase) => {
          if (currentPhase === 'Inhale') {
            setSecondsLeft(PHASE_DURATIONS.Hold);
            return 'Hold';
          }
          if (currentPhase === 'Hold') {
            setSecondsLeft(PHASE_DURATIONS.Exhale);
            return 'Exhale';
          }
          setCyclesCompleted((c) => c + 1);
          setSecondsLeft(PHASE_DURATIONS.Inhale);
          return 'Inhale';
        });
        return 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isBreathing]);

  const resetBreathing = () => {
    setIsBreathing(false);
    setPhase('Inhale');
    setSecondsLeft(4);
    setCyclesCompleted(0);
  };

  return (
    <div className="space-y-6">
      {/* Scope & Safety Notice */}
      <section className="flex items-start gap-3.5 rounded-2xl border border-sky-200 bg-sky-50/70 p-5 text-sm text-[#0B1F3A]">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
        <div>
          <h2 className="font-display font-semibold">
            Mental Wellness & Sleep Education (Non-Clinical)
          </h2>
          <p className="mt-1 text-slate-700 leading-relaxed">
            HealthSphere AI supports everyday stress awareness, relaxation practices, and sleep
            hygiene education. It does not diagnose or treat mental health disorders. If you are
            experiencing severe distress or thoughts of self-harm, reach out immediately to local
            emergency services or a licensed mental health professional.
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Guided 4-4-6 Breathing Timer */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 flex flex-col justify-between lg:col-span-5">
          <div>
            <div className="flex items-center gap-2.5">
              <Wind className="h-5 w-5 text-teal-600" />
              <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
                4-4-6 Paced Breathing Exercise
              </h3>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
              Lengthening your exhale gently activates calming parasympathetic nervous system
              pathways during moments of stress.
            </p>
          </div>

          <div className="my-6 flex flex-col items-center justify-center rounded-2xl bg-sky-50/70 py-8 px-4 border border-sky-100">
            <div
              className={`flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 transition-transform duration-700 ${
                phase === 'Inhale'
                  ? 'scale-105 border-teal-500 bg-white'
                  : phase === 'Hold'
                  ? 'scale-105 border-[#0B1F3A] bg-white'
                  : 'scale-95 border-sky-400 bg-sky-50'
              }`}
            >
              <span className="text-xs font-semibold text-teal-700">{phase}</span>
              <span className="font-mono-tabular text-3xl font-bold text-[#0B1F3A]">
                {secondsLeft}s
              </span>
            </div>
            <p className="mt-4 font-mono-tabular text-xs text-slate-500">
              Completed cycles: {cyclesCompleted}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsBreathing((b) => !b)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0F766E]"
            >
              {isBreathing ? (
                <>
                  <Pause className="h-4 w-4" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" />
                  <span>Start Breathing</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={resetBreathing}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reset</span>
            </button>
          </div>
        </section>

        {/* Sleep & Stress Routines */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 space-y-5 lg:col-span-7">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
              <div className="flex items-center gap-2 text-[#0B1F3A]">
                <Brain className="h-4 w-4 text-teal-600" />
                <h4 className="font-display text-sm font-semibold">Everyday Stress Signals</h4>
              </div>
              <ul className="mt-2.5 space-y-1.5 text-xs text-slate-600 list-disc pl-4">
                <li>Muscle tightness in jaw, neck, or shoulders</li>
                <li>Racing thoughts or difficulty focusing on one task</li>
                <li>Irritability, fatigue, or afternoon caffeine reliance</li>
              </ul>
            </div>

            <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
              <div className="flex items-center gap-2 text-[#0B1F3A]">
                <Moon className="h-4 w-4 text-teal-600" />
                <h4 className="font-display text-sm font-semibold">Sleep Improvement Pillars</h4>
              </div>
              <ul className="mt-2.5 space-y-1.5 text-xs text-slate-600 list-disc pl-4">
                <li>Fixed wake-up time 7 days a week</li>
                <li>Dim screens 45 minutes before sleep</li>
                <li>Cool, dark, quiet sleeping environment</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-4">
            <h4 className="font-display text-sm font-semibold text-[#0B1F3A]">
              Healthy Daily Emotional Routine
            </h4>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3 text-xs text-slate-700">
              <div className="rounded-xl border border-slate-200/70 p-3">
                <p className="font-semibold text-[#0B1F3A]">Morning Anchor</p>
                <p className="mt-1 text-slate-600">
                  10 minutes of natural daylight + water before checking heavy notifications.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200/70 p-3">
                <p className="font-semibold text-[#0B1F3A]">Midday Reset</p>
                <p className="mt-1 text-slate-600">
                  Short walk or 3 minutes of paced breathing away from screens.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200/70 p-3">
                <p className="font-semibold text-[#0B1F3A]">Evening Wind-Down</p>
                <p className="mt-1 text-slate-600">
                  Write tomorrow’s top 2 priorities down to quiet late-night rumination.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <AgentInlineAsk
        moduleName="Mental Wellness & Sleep"
        placeholder="Ask about stress recovery, sleep hygiene routines, or relaxation habits..."
        quickPrompts={[
          'How can I improve my sleep quality naturally?',
          'How can I manage everyday academic or work stress?',
          'What signs suggest it is time to speak with a mental health professional?',
        ]}
      />
    </div>
  );
}
