import React, { useState } from 'react';
import { Activity, CheckCircle2, Dumbbell, Footprints } from 'lucide-react';
import { AgentInlineAsk } from '../AgentInlineAsk';

const WALKING_BENEFITS = [
  {
    title: 'Cardiovascular Circulation',
    detail: 'Supports healthy blood pressure, resting heart rate efficiency, and vascular tone.',
  },
  {
    title: 'Metabolic & Digestive Support',
    detail: 'A 10–15 minute walk after meals helps smooth post-meal blood glucose excursions.',
  },
  {
    title: 'Joint Lubrication & Bone Strength',
    detail: 'Low-impact weight-bearing steps nourish cartilage and maintain lower-body bone density.',
  },
  {
    title: 'Mood & Mental Clarity',
    detail: 'Outdoor walking reduces daytime restlessness and reinforces healthy sleep drive at night.',
  },
];

export function FitnessView() {
  const [dailyMinutes, setDailyMinutes] = useState(25);
  const [daysPerWeek, setDaysPerWeek] = useState(5);

  const weeklyMinutes = dailyMinutes * daysPerWeek;
  const meetsGuideline = weeklyMinutes >= 150;

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200/80 bg-white p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-teal-700">
            <Dumbbell className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#0B1F3A]">
              Fitness, Walking & Physical Wellness
            </h2>
            <p className="mt-1 max-w-3xl text-sm leading-relaxed text-slate-600">
              Consistent, enjoyable daily movement matters far more than extreme short-lived
              workouts. Public health guidelines encourage 150 minutes of moderate aerobic activity
              plus muscle-strengthening movement twice weekly.
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Weekly Routine Planner */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 lg:col-span-6 space-y-5">
          <div className="flex items-center gap-2.5">
            <Activity className="h-5 w-5 text-teal-600" />
            <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
              Weekly Movement Goal Estimator
            </h3>
          </div>

          <div>
            <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
              <span>Minutes per session</span>
              <span className="font-mono-tabular font-semibold text-[#0B1F3A]">
                {dailyMinutes} min
              </span>
            </div>
            <input
              type="range"
              min={10}
              max={60}
              step={5}
              value={dailyMinutes}
              onChange={(e) => setDailyMinutes(Number(e.target.value))}
              className="w-full accent-[#0D9488]"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
              <span>Active days per week</span>
              <span className="font-mono-tabular font-semibold text-[#0B1F3A]">
                {daysPerWeek} days
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={7}
              step={1}
              value={daysPerWeek}
              onChange={(e) => setDaysPerWeek(Number(e.target.value))}
              className="w-full accent-[#0D9488]"
            />
          </div>

          <div className="rounded-xl border border-sky-100 bg-sky-50/70 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-600">Estimated Weekly Total</span>
              <span className="font-mono-tabular text-2xl font-bold text-[#0B1F3A]">
                {weeklyMinutes} min/wk
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              {meetsGuideline
                ? 'Meets the general 150-minute/week moderate aerobic wellness target. Pair with 2 days of light bodyweight strength and gentle stretching.'
                : 'A great foundation. Even 10-minute movement breaks after meals help build smoothly toward 150 minutes/week.'}
            </p>
          </div>
        </section>

        {/* Walking Benefits */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 lg:col-span-6">
          <div className="flex items-center gap-2.5 mb-4">
            <Footprints className="h-5 w-5 text-teal-600" />
            <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
              Benefits of Daily Brisk Walking
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {WALKING_BENEFITS.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-100 bg-slate-50/70 p-4"
              >
                <h4 className="font-display text-sm font-semibold text-[#0B1F3A]">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Healthy Routine Suggestions */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-6">
        <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
          Sustainable Daily Movement Habits
        </h3>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {[
            'Stand and stretch neck, shoulders, and hips for 3 minutes every hour of desk work.',
            'Start with a 5-minute gentle warm-up before brisk walking or home strength exercises.',
            'Stop immediately and seek clinical evaluation if exertion triggers chest discomfort or dizziness.',
          ].map((tip) => (
            <div
              key={tip}
              className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/60 p-4 text-xs leading-relaxed text-slate-700"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
              <span>{tip}</span>
            </div>
          ))}
        </div>
      </section>

      <AgentInlineAsk
        moduleName="Fitness & Exercise"
        placeholder="Ask about beginner walking plans, desk posture stretches, or safe exercise habits..."
        quickPrompts={[
          'What are the health benefits of walking 30 minutes daily?',
          'How can students stay active during long study days?',
          'What warning signs mean I should stop exercising and rest?',
        ]}
      />
    </div>
  );
}
