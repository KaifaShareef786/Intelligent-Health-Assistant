import React, { useState } from 'react';
import { Apple, CheckCircle2, Droplets, Utensils } from 'lucide-react';
import { AgentInlineAsk } from '../AgentInlineAsk';

const FOOD_GROUPS = [
  {
    name: 'Vegetables & Whole Fruits',
    portion: '50% of Plate',
    examples: 'Spinach, broccoli, carrots, tomatoes, berries, apples, citrus',
    benefit: 'Supplies dietary fiber, potassium, vitamin C, folate, and protective phytonutrients.',
  },
  {
    name: 'Whole Grains & Complex Carbs',
    portion: '25% of Plate',
    examples: 'Oats, brown rice, whole-wheat roti, quinoa, barley, millets',
    benefit: 'Delivers steady glucose release, B vitamins, and digestive fiber without sharp spikes.',
  },
  {
    name: 'Lean & Plant Proteins',
    portion: '25% of Plate',
    examples: 'Lentils, chickpeas, beans, fish, eggs, skinless poultry, tofu, yogurt',
    benefit: 'Supports tissue repair, enzymes, immune cells, and long-lasting meal satiety.',
  },
  {
    name: 'Healthy Fats & Hydration',
    portion: 'Moderation + Water',
    examples: 'Olive or canola oil, walnuts, almonds, flaxseeds, plain water',
    benefit: 'Aids absorption of fat-soluble vitamins (A, D, E, K) and maintains cellular membrane health.',
  },
];

const EATING_HABITS = [
  'Include colorful vegetables in at least two main meals daily.',
  'Choose whole fruit over sweetened fruit juices for natural fiber.',
  'Keep plain water as your primary beverage instead of sugary sodas.',
  'Eat mindfully without rushing so fullness signals register naturally.',
  'Limit deep-fried snacks and excess added salt during home cooking.',
];

export function NutritionView() {
  const [selectedGroup, setSelectedGroup] = useState(0);
  const [activityLevel, setActivityLevel] = useState<'light' | 'moderate' | 'active'>('moderate');
  const [warmClimate, setWarmClimate] = useState(false);

  // General educational adult fluid guidance range (liters/day)
  const baseLiters = activityLevel === 'light' ? 2.1 : activityLevel === 'moderate' ? 2.6 : 3.1;
  const adjustedLiters = Number((baseLiters + (warmClimate ? 0.5 : 0)).toFixed(1));
  const estimatedGlasses = Math.round((adjustedLiters * 1000) / 250);

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-teal-700">
            <Apple className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#0B1F3A]">
              Nutrition & Balanced Diet Education
            </h2>
            <p className="mt-1 max-w-3xl text-sm leading-relaxed text-slate-600">
              Evidence-aligned everyday nutrition focuses on food variety, whole-food nourishment,
              and steady hydration—not extreme restriction. Explore food groups and hydration
              awareness below.
            </p>
          </div>
        </div>
      </section>

      {/* Balanced Plate & Food Groups */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
              Interactive Balanced Plate Guide
            </h3>
            <span className="text-xs text-slate-500">Select a food group</span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {FOOD_GROUPS.map((group, index) => (
              <button
                key={group.name}
                type="button"
                onClick={() => setSelectedGroup(index)}
                className={`rounded-xl border p-4 text-left transition-colors ${
                  selectedGroup === index
                    ? 'border-[#0D9488] bg-sky-50/70'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-semibold text-[#0B1F3A]">
                    {group.name}
                  </span>
                  <Utensils className="h-4 w-4 shrink-0 text-teal-600" />
                </div>
                <p className="mt-1 font-mono-tabular text-xs font-medium text-teal-700">
                  {group.portion}
                </p>
              </button>
            ))}
          </div>

          <div className="mt-5 border-t border-slate-100 pt-5">
            <h4 className="font-display text-sm font-semibold text-[#0B1F3A]">
              {FOOD_GROUPS[selectedGroup].name} ·{' '}
              <span className="text-teal-700">{FOOD_GROUPS[selectedGroup].portion}</span>
            </h4>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              {FOOD_GROUPS[selectedGroup].benefit}
            </p>
            <p className="mt-2 text-xs text-slate-500">
              <strong className="text-slate-700">Everyday examples:</strong>{' '}
              {FOOD_GROUPS[selectedGroup].examples}
            </p>
          </div>
        </div>

        {/* Hydration Awareness Estimator */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 flex flex-col justify-between lg:col-span-5">
          <div>
            <div className="flex items-center gap-2.5">
              <Droplets className="h-5 w-5 text-sky-600" />
              <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
                Hydration Awareness Estimator
              </h3>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
              General adult daily fluid guidance varies with activity and temperature. Individuals
              with kidney or heart conditions should follow their clinician’s fluid guidance.
            </p>

            <div className="mt-4">
              <label className="block text-xs font-semibold text-slate-700 mb-2">
                Daily Activity Level
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'light', label: 'Light' },
                    { id: 'moderate', label: 'Moderate' },
                    { id: 'active', label: 'Active' },
                  ] as const
                ).map((lvl) => (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => setActivityLevel(lvl.id)}
                    className={`rounded-lg border py-2 text-xs font-medium transition-colors ${
                      activityLevel === lvl.id
                        ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {lvl.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <button
                type="button"
                onClick={() => setWarmClimate((prev) => !prev)}
                className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-medium transition-colors ${
                  warmClimate
                    ? 'border-teal-400 bg-teal-50/70 text-[#0B1F3A]'
                    : 'border-slate-200 bg-slate-50/70 text-slate-700'
                }`}
              >
                <span>Warm Weather / Outdoor Sweating</span>
                <span className="font-semibold text-teal-700">
                  {warmClimate ? 'Included (+0.5 L)' : 'Off'}
                </span>
              </button>
            </div>
          </div>

          <div className="mt-6 rounded-xl bg-sky-50/80 p-4 border border-sky-100">
            <p className="text-xs font-medium text-slate-600">
              General Educational Fluid Range
            </p>
            <div className="mt-1 flex items-baseline gap-3">
              <span className="font-mono-tabular text-2xl font-bold text-[#0B1F3A]">
                ~{adjustedLiters} Liters/day
              </span>
              <span className="font-mono-tabular text-xs text-teal-700 font-medium">
                (approx. {estimatedGlasses} cups of 250 ml)
              </span>
            </div>
            <p className="mt-1.5 text-[11px] text-slate-500">
              Includes plain water, broths, milk, and water-rich fruits and vegetables.
            </p>
          </div>
        </div>
      </section>

      {/* Healthy Eating Habits */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-6">
        <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
          Everyday Healthy Eating Habits
        </h3>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {EATING_HABITS.map((habit) => (
            <div
              key={habit}
              className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 text-sm text-slate-700"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
              <span>{habit}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Single Agent Integration */}
      <AgentInlineAsk
        moduleName="Nutrition & Diet"
        placeholder="Ask about balanced meals, fiber, hydration, or healthy food swaps..."
        quickPrompts={[
          'What does a balanced lunch look like for sustained energy?',
          'What are common signs of mild dehydration?',
          'How can I reduce added sugar in everyday meals?',
        ]}
      />
    </div>
  );
}
