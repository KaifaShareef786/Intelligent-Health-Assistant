import React, { useState } from 'react';
import { CheckSquare, ShieldCheck, Square } from 'lucide-react';
import { AgentInlineAsk } from '../AgentInlineAsk';

const PREVENTIVE_DOMAINS = [
  {
    title: 'Hand & Respiratory Hygiene',
    points: [
      'Wash hands with soap and running water for at least 20 seconds before meals and after public transit.',
      'Cover coughs and sneezes with a bent elbow or tissue, then dispose safely.',
      'Ventilate indoor rooms regularly to reduce stagnant respiratory droplets.',
    ],
  },
  {
    title: 'Routine Checkups & Screenings',
    points: [
      'Schedule periodic blood pressure, vision, and dental checkups as recommended for your age group.',
      'Keep vaccination records updated in consultation with your healthcare provider.',
      'Track personal family health history to inform preventive screening discussions.',
    ],
  },
  {
    title: 'First Aid Readiness',
    points: [
      'Keep sterile gauze, adhesive bandages, clean thermometer, and emergency numbers accessible at home.',
      'Rinse minor clean cuts with running water; cool minor burns under cool running water for 10–20 minutes.',
      'Never apply butter, oil, or toothpaste to burns.',
    ],
  },
  {
    title: 'Seasonal & Heat Safety',
    points: [
      'Hydrate early during warm weather and limit strenuous outdoor activity at peak afternoon heat.',
      'Recognize heat exhaustion cues (heavy sweating, dizziness, nausea) and cool down promptly.',
      'Seek urgent care immediately if confusion, fainting, or persistent high fever occurs.',
    ],
  },
];

const CHECKLIST_ITEMS = [
  'Home first-aid kit stocked and checked for expired items',
  'Local emergency medical service numbers saved and visible',
  '20-second handwashing habit practiced before eating',
  'Annual dental & routine preventive wellness visit planned',
  'Clean reusable water bottle carried for daily hydration',
];

export function PreventiveView() {
  const [checked, setChecked] = useState<string[]>([CHECKLIST_ITEMS[2]]);

  const toggleItem = (item: string) => {
    setChecked((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200/80 bg-white p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-teal-700">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#0B1F3A]">
              Preventive Healthcare & Hygiene Readiness
            </h2>
            <p className="mt-1 max-w-3xl text-sm leading-relaxed text-slate-600">
              Prevention reduces avoidable illness through daily hygiene, seasonal awareness,
              preparedness, and timely routine checkups.
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {PREVENTIVE_DOMAINS.map((domain) => (
          <section
            key={domain.title}
            className="rounded-2xl border border-slate-200/80 bg-white p-6"
          >
            <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
              {domain.title}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 list-disc pl-5 leading-relaxed">
              {domain.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {/* Interactive Preparedness Checklist */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
              Personal Preventive Readiness Checklist
            </h3>
            <p className="text-xs text-slate-500">
              Interactive session checklist for everyday household & hygiene awareness
            </p>
          </div>
          <span className="font-mono-tabular text-xs font-semibold text-teal-700">
            {checked.length} / {CHECKLIST_ITEMS.length} completed
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {CHECKLIST_ITEMS.map((item) => {
            const isDone = checked.includes(item);
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleItem(item)}
                className={`flex items-start gap-3 rounded-xl border p-3.5 text-left text-xs font-medium transition-colors ${
                  isDone
                    ? 'border-teal-300 bg-teal-50/50 text-[#0B1F3A]'
                    : 'border-slate-200 bg-slate-50/60 text-slate-700 hover:bg-slate-100/70'
                }`}
              >
                {isDone ? (
                  <CheckSquare className="h-4 w-4 shrink-0 text-teal-700" />
                ) : (
                  <Square className="h-4 w-4 shrink-0 text-slate-400" />
                )}
                <span>{item}</span>
              </button>
            );
          })}
        </div>
      </section>

      <AgentInlineAsk
        moduleName="Preventive Healthcare"
        placeholder="Ask about hygiene practices, routine checkups, or everyday first aid readiness..."
        quickPrompts={[
          'What items belong in a basic home first aid kit?',
          'What are common warning signs that require prompt medical attention?',
          'How can I protect myself during seasonal weather shifts?',
        ]}
      />
    </div>
  );
}
