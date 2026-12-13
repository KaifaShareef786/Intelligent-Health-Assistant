import type { HealthTopic, KnowledgeDomain } from '../types/health';

export const KNOWLEDGE_DOMAINS: KnowledgeDomain[] = [
  'General Health Awareness',
  'Nutrition',
  'Fitness',
  'Mental Wellness',
  'Sleep',
  'Hygiene',
  'Preventive Healthcare',
  'Common Health Conditions',
  'First Aid Awareness',
  'Healthy Lifestyle',
];

export const HEALTH_TOPICS: HealthTopic[] = [
  {
    id: 'balanced-nutrition',
    title: 'Balanced Diet & Macronutrients',
    category: 'Nutrition',
    overviewCategory: 'Nutrition',
    shortExplanation:
      'Understanding how whole grains, lean proteins, healthy fats, fruits, and vegetables work together to fuel cellular energy and tissue repair.',
    importantFacts: [
      'Half of a typical balanced plate consists of colorful non-starchy vegetables and whole fruits rich in fiber and micronutrients.',
      'Whole grains provide slower-releasing carbohydrates that support steady blood glucose and sustained cognitive focus.',
      'Dietary protein from legumes, fish, poultry, eggs, or dairy aids muscle maintenance and immune antibody synthesis.',
    ],
    preventionTips: [
      'Limit ultra-processed snacks high in added sugars, refined sodium, and trans fats.',
      'Read nutrition labels for serving sizes and added sugar content before daily consumption.',
      'Prepare meals using steaming, baking, or grilling instead of frequent deep frying.',
    ],
    healthyPractices: [
      'Include a source of fiber and protein at every main meal to improve satiety.',
      'Rotate seasonal vegetables across dark leafy greens, orange root vegetables, and cruciferous produce.',
      'Eat at regular intervals without skipping meals excessively.',
    ],
    whenToSeekHelp: [
      'Unexplained significant weight loss or gain over a short period.',
      'Persistent digestive pain, difficulty swallowing, or chronic fatigue despite adequate meals.',
      'Before starting restrictive therapeutic diets if managing diabetes, kidney, or heart conditions.',
    ],
    readTime: '4 min read',
  },
  {
    id: 'hydration-electrolytes',
    title: 'Hydration & Fluid Balance',
    category: 'Nutrition',
    overviewCategory: 'Nutrition',
    shortExplanation:
      'Water regulates body temperature, lubricates joints, transports nutrients, and supports kidney filtration throughout the day.',
    importantFacts: [
      'Even mild fluid loss of 1–2% of body weight can contribute to fatigue, headaches, and reduced concentration.',
      'Fluid needs vary based on climate, physical exertion, body size, and illness such as fever.',
      'Water-rich foods like cucumbers, melons, oranges, and soups contribute meaningfully to daily hydration.',
    ],
    preventionTips: [
      'Drink fluids steadily throughout the day rather than waiting until intense thirst sets in.',
      'Increase water intake during hot weather, outdoor work, or moderate-to-vigorous exercise.',
      'Avoid relying primarily on heavily caffeinated or sugary sodas for primary hydration.',
    ],
    healthyPractices: [
      'Keep a clean reusable water bottle within arm’s reach during study or desk work.',
      'Check urine color as a simple everyday awareness cue—pale straw color generally indicates adequate hydration.',
      'Replenish fluids and natural electrolytes after heavy sweating.',
    ],
    whenToSeekHelp: [
      'Inability to keep fluids down for more than 24 hours due to persistent vomiting.',
      'Signs of severe dehydration such as dizziness upon standing, confusion, very little urine, or rapid heartbeat.',
      'Dry crying, sunken eyes, or unusual lethargy in infants or older adults.',
    ],
    readTime: '3 min read',
  },
  {
    id: 'cardio-walking-fitness',
    title: 'Daily Movement & Walking Benefits',
    category: 'Fitness',
    overviewCategory: 'Physical Health',
    shortExplanation:
      'Regular aerobic movement strengthens cardiovascular circulation, supports healthy blood pressure, and improves everyday stamina.',
    importantFacts: [
      'Global public health guidelines commonly recommend at least 150 minutes of moderate aerobic activity per week for adults.',
      'Brisk walking for 20–30 minutes daily is accessible, low-impact, and supports joint mobility and mood.',
      'Breaking up long periods of sitting with 2–5 minutes of light movement every hour improves circulation.',
    ],
    preventionTips: [
      'Warm up gently for 5 minutes before brisk activity and wear supportive footwear.',
      'Increase walking duration or pace gradually rather than making sudden intense jumps.',
      'Stay alert to weather conditions and hydrate before and after outdoor walks.',
    ],
    healthyPractices: [
      'Take a 10–15 minute walk after meals to aid digestion and post-meal glucose regulation.',
      'Use stairs instead of elevators for 1–2 floors when safely feasible.',
      'Pair walking with a friend or calming audio to build a sustainable daily habit.',
    ],
    whenToSeekHelp: [
      'Chest tightness, dizziness, or unusual shortness of breath during light exertion.',
      'Sharp joint pain or swelling that persists after resting.',
      'Before starting vigorous exercise programs if you have known heart, respiratory, or metabolic conditions.',
    ],
    readTime: '4 min read',
  },
  {
    id: 'strength-mobility',
    title: 'Functional Strength & Posture',
    category: 'Fitness',
    overviewCategory: 'Physical Health',
    shortExplanation:
      'Maintaining muscle strength, core stability, and joint flexibility protects posture and reduces everyday strain injuries.',
    importantFacts: [
      'Adults benefit from muscle-strengthening activities involving major muscle groups on two or more days per week.',
      'Prolonged screen posture can tighten neck, shoulder, and hip flexor muscles.',
      'Bodyweight movements like wall push-ups, chair squats, and gentle stretches require no specialized equipment.',
    ],
    preventionTips: [
      'Adjust chair and monitor height so screens sit near eye level and shoulders remain relaxed.',
      'Lift heavier objects by bending at the knees and keeping the load close to your center.',
      'Avoid forcing joints past comfortable range of motion during stretching.',
    ],
    healthyPractices: [
      'Perform gentle neck, shoulder, and thoracic mobility stretches between long desk sessions.',
      'Include balance exercises such as heel-to-toe walking or single-leg stands near a stable support.',
      'Allow at least 48 hours of recovery before training the same muscle group intensely.',
    ],
    whenToSeekHelp: [
      'Back or neck discomfort accompanied by numbness, tingling, or weakness down an arm or leg.',
      'Sudden joint instability or inability to bear weight following a twist or fall.',
    ],
    readTime: '4 min read',
  },
  {
    id: 'sleep-architecture',
    title: 'Restorative Sleep Hygiene',
    category: 'Sleep',
    overviewCategory: 'Sleep Health',
    shortExplanation:
      'Consistent, quality sleep restores neural memory consolidation, hormonal balance, immune resilience, and emotional steadiness.',
    importantFacts: [
      'Most adults require 7 to 9 hours of consolidated sleep per night for optimal cognitive and physical function.',
      'Circadian rhythms synchronize strongly with morning natural daylight exposure and consistent wake times.',
      'Blue-enriched bright screens close to bedtime can delay natural evening melatonin signaling.',
    ],
    preventionTips: [
      'Avoid caffeine within 6–8 hours of your planned bedtime.',
      'Keep heavy meals and intense workouts at least 2–3 hours before sleep.',
      'Reserve the sleeping environment primarily for rest rather than stressful work tasks.',
    ],
    healthyPractices: [
      'Wake up at the same time every day—including weekends—to anchor your internal clock.',
      'Dim room lighting and switch to calm reading or breathing 30–45 minutes before bed.',
      'Keep the bedroom cool, quiet, and comfortably dark.',
    ],
    whenToSeekHelp: [
      'Persistent difficulty falling or staying asleep lasting more than a few weeks.',
      'Loud habitual snoring accompanied by gasping pauses or severe daytime sleepiness.',
      'Waking up unrefreshed despite spending adequate hours in bed.',
    ],
    readTime: '5 min read',
  },
  {
    id: 'stress-regulation',
    title: 'Everyday Stress Management',
    category: 'Mental Wellness',
    overviewCategory: 'Mental Wellness',
    shortExplanation:
      'Recognizing chronic stress signals early and practicing structured nervous-system down-regulation protects both emotional and physical health.',
    importantFacts: [
      'Short-term stress helps focus attention, but prolonged unmanaged stress elevates tension, irritability, and sleep disruption.',
      'Slow diaphragmatic breathing with longer exhalations engages the parasympathetic calming response.',
      'Social connection, realistic boundaries, and physical movement are evidence-backed buffers against burnout.',
    ],
    preventionTips: [
      'Break overwhelming academic or work projects into single, time-boxed 25-minute tasks.',
      'Limit continuous exposure to distressing news feeds late at night.',
      'Notice early physical cues such as jaw clenching, shallow breathing, or shoulder tension.',
    ],
    healthyPractices: [
      'Practice 4-4-6 paced breathing for three minutes during stressful transitions.',
      'Step outdoors for 10 minutes of daylight and greenery when feeling mentally overloaded.',
      'Journal worries briefly before evening wind-down to clear mental clutter.',
    ],
    whenToSeekHelp: [
      'Persistent sadness, hopelessness, panic episodes, or loss of interest in daily life lasting two weeks or more.',
      'Stress interfering severely with sleep, appetite, studies, or relationships.',
      'Any thoughts of harming yourself or others—seek immediate crisis support or emergency care.',
    ],
    readTime: '5 min read',
  },
  {
    id: 'hand-respiratory-hygiene',
    title: 'Hand & Respiratory Hygiene',
    category: 'Hygiene',
    overviewCategory: 'Disease Prevention',
    shortExplanation:
      'Simple everyday hygiene habits dramatically interrupt the spread of common respiratory and gastrointestinal infections.',
    importantFacts: [
      'Washing hands thoroughly with soap and clean running water for at least 20 seconds removes most surface pathogens.',
      'Respiratory droplets travel farthest during uncovered coughs and sneezes in poorly ventilated indoor rooms.',
      'Frequently touched shared objects—phones, keyboards, door handles—carry microbes easily to eyes, nose, and mouth.',
    ],
    preventionTips: [
      'Wash hands before preparing or eating food, after using the restroom, and after returning from public transit.',
      'Cough or sneeze into a bent elbow or disposable tissue rather than bare hands.',
      'Improve indoor airflow by opening windows briefly when gathering in shared spaces.',
    ],
    healthyPractices: [
      'Use an alcohol-based hand sanitizer (at least 60% alcohol) when soap and water are unavailable.',
      'Avoid touching your eyes, nose, and mouth with unwashed hands.',
      'Stay home and rest when experiencing contagious fever or acute respiratory symptoms.',
    ],
    whenToSeekHelp: [
      'High fever, difficulty breathing, or persistent chest discomfort accompanying a respiratory illness.',
      'Skin infections around cuts showing spreading redness, warmth, or pus.',
    ],
    readTime: '3 min read',
  },
  {
    id: 'preventive-screenings',
    title: 'Routine Preventive Checkups',
    category: 'Preventive Healthcare',
    overviewCategory: 'Disease Prevention',
    shortExplanation:
      'Periodic wellness visits, blood pressure checks, and recommended immunizations detect silent risks early when intervention is simplest.',
    importantFacts: [
      'Elevated blood pressure and early blood sugar changes often have no noticeable symptoms for years.',
      'Dental checkups every 6–12 months protect oral health and help prevent gum inflammation.',
      'Keeping an up-to-date record of vaccinations and allergies helps clinicians provide safer care.',
    ],
    preventionTips: [
      'Schedule annual or clinician-recommended baseline checkups rather than waiting only for acute illness.',
      'Learn your family health history to discuss personalized preventive screening timelines with a doctor.',
      'Protect eyes from prolonged UV exposure and schedule periodic vision checks.',
    ],
    healthyPractices: [
      'Write down questions before medical appointments so key concerns are addressed clearly.',
      'Follow recommended immunization schedules advised by your local public health authority.',
      'Track blood pressure periodically if advised by a healthcare provider.',
    ],
    whenToSeekHelp: [
      'Any new, persistent lump, unexplained bleeding, or unusual change in vision or skin moles.',
      'Repeated elevated home blood pressure readings accompanied by headache or blurred vision.',
    ],
    readTime: '4 min read',
  },
  {
    id: 'fever-dehydration-signs',
    title: 'Recognizing Fever & Dehydration',
    category: 'Common Health Conditions',
    overviewCategory: 'General Healthcare',
    shortExplanation:
      'Understanding how fever reflects the body’s immune response and knowing when common symptoms require clinical evaluation.',
    importantFacts: [
      'Fever is a temporary rise in body temperature often triggered as the immune system responds to infection.',
      'Mild viral illnesses commonly cause temporary fatigue, body aches, and reduced appetite alongside fever.',
      'Rest and steady oral fluids help prevent secondary dehydration during recovery.',
    ],
    preventionTips: [
      'Monitor temperature with a clean thermometer rather than estimating by touch alone.',
      'Dress in light breathable layers and keep room temperature comfortable rather than bundling heavily.',
      'Avoid self-medicating with leftover antibiotics—antibiotics do not treat viral infections and require a prescription.',
    ],
    healthyPractices: [
      'Sip water, clear broths, or oral rehydration fluids in small frequent amounts.',
      'Prioritize quiet rest so the body can allocate energy to recovery.',
      'Consult a pharmacist or physician before taking any fever-reducing medicine, especially for children or chronic conditions.',
    ],
    whenToSeekHelp: [
      'Fever accompanied by stiff neck, severe headache, confusion, rash, or difficulty breathing.',
      'High persistent fever lasting more than 3 days or worsening after brief improvement.',
      'Any fever in a newborn or infant under 3 months old requires prompt medical evaluation.',
    ],
    readTime: '4 min read',
  },
  {
    id: 'basic-first-aid',
    title: 'Everyday First Aid Readiness',
    category: 'First Aid Awareness',
    overviewCategory: 'General Healthcare',
    shortExplanation:
      'Calm, safe initial steps for minor cuts, mild burns, and household preparedness while recognizing when emergency services are required.',
    importantFacts: [
      'For minor clean cuts, gentle rinsing with clean running water removes debris far better than harsh chemicals.',
      'Cool—not ice-cold—running water for 10 to 20 minutes helps limit heat depth in minor superficial burns.',
      'Applying butter, toothpaste, or oils to a burn traps heat and increases infection risk.',
    ],
    preventionTips: [
      'Maintain a well-stocked, unexpired home first aid kit with sterile gauze, bandages, thermometer, and emergency numbers.',
      'Keep emergency contacts posted visibly for all household members.',
      'Store household cleaners and medicines safely out of children’s reach.',
    ],
    healthyPractices: [
      'Apply gentle firm pressure with clean cloth or sterile gauze to minor bleeding.',
      'Wash hands or wear disposable gloves before caring for someone else’s wound.',
      'Learn certified CPR and choking response from a recognized local training organization.',
    ],
    whenToSeekHelp: [
      'Deep, gaping, or heavily bleeding wounds that do not stop with firm direct pressure.',
      'Burns covering large areas, blistering deeply, or affecting the face, hands, joints, or airway.',
      'Any suspected fracture, head trauma, poisoning, or choking emergency—call local emergency services immediately.',
    ],
    readTime: '4 min read',
  },
  {
    id: 'metabolic-healthy-habits',
    title: 'Sustainable Daily Healthy Habits',
    category: 'Healthy Lifestyle',
    overviewCategory: 'General Healthcare',
    shortExplanation:
      'Small, repeatable daily behaviors in nutrition, movement, sleep, and screen hygiene compound into long-term vitality.',
    importantFacts: [
      'Sustainable habits rely on realistic environmental cues rather than short bursts of willpower.',
      'Consistent meal timing, hydration, and light movement support stable energy throughout study and workdays.',
      'Avoiding tobacco and limiting excessive caffeine supports heart and vascular health.',
    ],
    preventionTips: [
      'Introduce one manageable habit at a time instead of overhauling every routine overnight.',
      'Take brief visual breaks (20-20-20 rule) during prolonged computer use to reduce eye strain.',
      'Plan balanced snacks such as nuts, yogurt, or fruit ahead of busy afternoons.',
    ],
    healthyPractices: [
      'Start mornings with a glass of water and 5 minutes of natural daylight.',
      'Schedule movement breaks on your calendar like any other priority.',
      'Reflect weekly on sleep quality, hydration, and stress balance.',
    ],
    whenToSeekHelp: [
      'Persistent exhaustion, mood shifts, or physical symptoms that do not improve with healthy routine adjustments.',
    ],
    readTime: '3 min read',
  },
  {
    id: 'heat-weather-safety',
    title: 'Heat Exhaustion & Seasonal Care',
    category: 'Preventive Healthcare',
    overviewCategory: 'Disease Prevention',
    shortExplanation:
      'Staying ahead of high-temperature heat strain and seasonal weather shifts through hydration, shade, and early symptom recognition.',
    importantFacts: [
      'Heat exhaustion can present with heavy sweating, weakness, cool clammy skin, nausea, and headache.',
      'Heat stroke is a medical emergency marked by high body temperature, confusion, hot skin, or fainting.',
      'Older adults, young children, and outdoor workers face higher risk during heat waves.',
    ],
    preventionTips: [
      'Schedule outdoor exercise or errands during cooler early morning or evening hours.',
      'Wear loose, light-colored breathable cotton clothing and sun protection.',
      'Never leave children, older adults, or pets inside parked vehicles.',
    ],
    healthyPractices: [
      'Move immediately to a shaded or air-conditioned space if feeling dizzy or overheated.',
      'Sip cool water slowly and apply damp cool cloths to neck and wrists.',
      'Check on elderly neighbors during extreme seasonal heat.',
    ],
    whenToSeekHelp: [
      'Confusion, slurred speech, seizures, fainting, or body temperature rising sharply—call emergency services immediately.',
      'Vomiting or symptoms that worsen or fail to improve within 30 minutes of cooling down.',
    ],
    readTime: '4 min read',
  },
];

export const SUGGESTED_CHAT_QUESTIONS = [
  'How can I maintain a healthy lifestyle?',
  'What is a balanced diet?',
  'What are common signs of dehydration?',
  'How can I improve my sleep?',
  'What are the benefits of exercise?',
  'How can I manage everyday stress?',
  'What are common warning signs that need medical attention?',
];

export const URDU_SUGGESTED_QUESTIONS = [
  'صحت مند طرزِ زندگی کیسے برقرار رکھی جا سکتی ہے؟',
  'متوازن غذا کیا ہے؟',
  'پانی کی کمی (ڈی ہائیڈریشن) کی عام علامات کیا ہیں؟',
  'اپنی نیند کو کیسے بہتر بنایا جا سکتا ہے؟',
  'روزانہ ورزش کے کیا فوائد ہیں؟',
];

export const OVERVIEW_PILLARS: Array<{
  title: 'Nutrition' | 'Physical Health' | 'Mental Wellness' | 'Sleep Health' | 'Disease Prevention' | 'General Healthcare';
  summary: string;
  keyFocus: string;
  targetSection: 'nutrition' | 'fitness' | 'mental-wellness' | 'preventive' | 'library';
}> = [
  {
    title: 'Nutrition',
    summary: 'Whole-food balance, hydration habits, and steady daily energy.',
    keyFocus: 'Food groups · Hydration · Smart habits',
    targetSection: 'nutrition',
  },
  {
    title: 'Physical Health',
    summary: 'Daily movement, brisk walking, posture, and sustainable stamina.',
    keyFocus: '150 min/week · Mobility · Recovery',
    targetSection: 'fitness',
  },
  {
    title: 'Mental Wellness',
    summary: 'Stress awareness, guided breathing, and emotional resilience.',
    keyFocus: 'Stress relief · Boundaries · Support',
    targetSection: 'mental-wellness',
  },
  {
    title: 'Sleep Health',
    summary: 'Circadian rhythm alignment and restorative evening routines.',
    keyFocus: '7–9 hrs · Light cues · Wind-down',
    targetSection: 'mental-wellness',
  },
  {
    title: 'Disease Prevention',
    summary: 'Hand hygiene, seasonal safety, and proactive wellness checkups.',
    keyFocus: 'Hygiene · Screenings · Prevention',
    targetSection: 'preventive',
  },
  {
    title: 'General Healthcare',
    summary: 'First aid readiness, symptom literacy, and when to see a doctor.',
    keyFocus: 'Safety · Red flags · Care navigation',
    targetSection: 'library',
  },
];

export const GARTNER_CAPABILITIES = [
  {
    id: 'perception',
    number: '01',
    title: 'Perception',
    definition:
      'The ability to interpret natural-language health questions, recognize symptoms, detect language (English or Urdu), and extract conversational context.',
    howItWorks:
      'Every prompt from the chatbot, symptom analyzer, or wellness modules enters the single HealthSphere AI core, which identifies the primary concern, tone, and active session history.',
    practicalExample:
      'When a user writes "I feel dizzy and haven’t drunk much water since morning," Perception identifies dizziness + fluid deficit as the core context and checks for red flags.',
    contribution:
      'Ensures users are understood naturally in plain English or Urdu without rigid medical codes or confusing forms.',
  },
  {
    id: 'decisioning',
    number: '02',
    title: 'Decisioning',
    definition:
      'Analytical evaluation that classifies the inquiry into relevant knowledge domains, screens for emergency warning signs, and selects safe educational priorities.',
    howItWorks:
      'Before writing a single sentence, the central agent assigns a primary Knowledge Domain and classifies safetyLevel (routine, advisory, or urgent_warning).',
    practicalExample:
      'If a user mentions chest tightness radiating to the arm, Decisioning escalates safetyLevel to urgent_warning so emergency guidance takes top priority.',
    contribution:
      'Prevents unsafe guesswork and guarantees consistent triage-aware educational routing across the entire platform.',
  },
  {
    id: 'actioning',
    number: '03',
    title: 'Actioning',
    definition:
      'Generating clear educational recommendations, practical self-care habits, clarifying follow-up prompts, and professional care guidance.',
    howItWorks:
      'Produces structured responses paired with clickable follow-up questions, relevant Health Awareness Library topics, and emergency action cards when needed.',
    practicalExample:
      'After explaining common causes of mild tension headaches, Actioning suggests hydration habits, asks about sleep duration, and notes when to see a doctor.',
    contribution:
      'Transforms passive health articles into interactive, actionable everyday guidance.',
  },
  {
    id: 'agency',
    number: '04',
    title: 'Agency',
    definition:
      'Autonomous goal-directed orchestration that organizes health education across modules while strictly enforcing non-diagnostic medical boundaries.',
    howItWorks:
      'One unified agent governs all interactive views—never claiming diagnosis, never prescribing medication dosages, and clearly stating AI limitations.',
    practicalExample:
      'If a user asks "Tell me the exact antibiotic dose for my sore throat," Agency declines dosage advice and explains why clinical evaluation is essential.',
    contribution:
      'Maintains unified reasoning, consistent safety ethics, and seamless continuity across the dashboard.',
  },
  {
    id: 'adaptability',
    number: '05',
    title: 'Adaptability',
    definition:
      'Dynamic adjustment of language (English and Urdu), explanation depth, and follow-up flow based on user preferences and conversation history.',
    howItWorks:
      'Detects Urdu script or explicit language selection and adapts response structure—from concise quick tips to detailed educational breakdowns.',
    practicalExample:
      'Switching to Urdu or asking a follow-up in Urdu immediately shifts explanations and suggested follow-up chips into natural Urdu.',
    contribution:
      'Makes preventive health literacy accessible to bilingual users and learners with varied needs.',
  },
  {
    id: 'knowledge',
    number: '06',
    title: 'Knowledge',
    definition:
      'Structured organization of evidence-aligned preventive health education across ten foundational wellness domains.',
    howItWorks:
      'Organizes guidance across General Health Awareness, Nutrition, Fitness, Mental Wellness, Sleep, Hygiene, Preventive Healthcare, Common Conditions, First Aid, and Healthy Lifestyle.',
    practicalExample:
      'A sleep query draws from Sleep Hygiene, Stress Regulation, and Healthy Lifestyle simultaneously and links directly to matching library articles.',
    contribution:
      'Connects conversational AI directly to the curated HealthSphere Awareness Library and real-time analytics.',
  },
];

// Clearly labeled demonstration baseline dataset for Analytics visualization
// so charts show meaningful educational patterns before heavy user activity,
// alongside live real-time session-tracked metrics.
export const DEMO_BASELINE_TREND = [
  { day: 'Mon', label: 'Sample Baseline', baselineInteractions: 14 },
  { day: 'Tue', label: 'Sample Baseline', baselineInteractions: 19 },
  { day: 'Wed', label: 'Sample Baseline', baselineInteractions: 16 },
  { day: 'Thu', label: 'Sample Baseline', baselineInteractions: 24 },
  { day: 'Fri', label: 'Sample Baseline', baselineInteractions: 21 },
  { day: 'Sat', label: 'Sample Baseline', baselineInteractions: 18 },
  { day: 'Sun', label: 'Sample Baseline', baselineInteractions: 22 },
];
