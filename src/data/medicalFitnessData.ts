export interface EyesightRow {
  branch: string;
  uncorrectedAcuity: string;
  correctedAcuity: string;
  myopiaLimit: string;
  hypermetropiaLimit: string;
  colourVision: string;
  lasikRule: string;
}

export const EYESIGHT_STANDARDS: EyesightRow[] = [
  {
    branch: 'NDA (Army) & CDS (IMA / OTA)',
    uncorrectedAcuity: '6/36 in each eye (max)',
    correctedAcuity: '6/6 in better, 6/9 in worse',
    myopiaLimit: '-2.50 D (Army) · -3.50 D (Grad entries)',
    hypermetropiaLimit: '+2.50 D (including astigmatism)',
    colourVision: 'CP-II / CP-III accepted',
    lasikRule: 'Allowed if age ≥ 20 at surgery, ≥ 12 months post-op, axial length ≤ 25.5 mm (Grad entries only; NOT for NDA under-20).',
  },
  {
    branch: 'NDA (Navy) & CDS (INA)',
    uncorrectedAcuity: '6/6, 6/9 (or 6/12 with glasses for select branches)',
    correctedAcuity: '6/6 in both eyes',
    myopiaLimit: '-0.75 D (NDA Navy) · -1.50 D (CDS INA)',
    hypermetropiaLimit: '+1.50 D',
    colourVision: 'CP-I strictly required',
    lasikRule: 'Permitted only for graduate entries (≥ 20 yrs at surgery, ≥ 1 yr stability, corneal thickness ≥ 450 µm).',
  },
  {
    branch: 'IAF Flying (NDA AF / CDS AFA / AFCAT Flying)',
    uncorrectedAcuity: '6/6 in one eye, 6/9 in other (correctable to 6/6)',
    correctedAcuity: '6/6 in both eyes (no spectacles in cockpit)',
    myopiaLimit: 'Nil (0.00 D myopia)',
    hypermetropiaLimit: '+2.00 D (manifest hypermetropia)',
    colourVision: 'CP-I strictly mandatory',
    lasikRule: 'Allowed for graduate Flying entries ONLY under strict IAF criteria (age ≥ 20 at surgery, ≥ 12 months post-op, axial length ≤ 25.5 mm).',
  },
  {
    branch: 'AFCAT Ground Duty (Technical & Non-Technical)',
    uncorrectedAcuity: '6/36 in each eye',
    correctedAcuity: '6/6 in better, 6/9 in worse',
    myopiaLimit: '-3.50 D',
    hypermetropiaLimit: '+3.50 D',
    colourVision: 'CP-II (Tech) · CP-III (Non-Tech)',
    lasikRule: 'Allowed if performed after age 20 with ≥ 12 months stability and normal topography.',
  },
];

export interface HeightWeightRow {
  heightCm: number;
  maleUnder20Kg: string;
  male20To30Kg: string;
  femaleUnder20Kg: string;
  female20To30Kg: string;
}

export const HEIGHT_WEIGHT_CHART: HeightWeightRow[] = [
  { heightCm: 152, maleUnder20Kg: '42.0 – 51.5', male20To30Kg: '44.0 – 54.0', femaleUnder20Kg: '40.0 – 49.0', female20To30Kg: '42.5 – 51.5' },
  { heightCm: 157, maleUnder20Kg: '45.0 – 55.0', male20To30Kg: '47.0 – 57.5', femaleUnder20Kg: '42.5 – 52.0', female20To30Kg: '45.0 – 55.0' },
  { heightCm: 162, maleUnder20Kg: '48.0 – 58.5', male20To30Kg: '50.0 – 61.0', femaleUnder20Kg: '45.5 – 55.5', female20To30Kg: '48.0 – 58.5' },
  { heightCm: 165, maleUnder20Kg: '49.5 – 60.5', male20To30Kg: '52.0 – 63.5', femaleUnder20Kg: '47.0 – 57.5', female20To30Kg: '49.5 – 60.5' },
  { heightCm: 168, maleUnder20Kg: '51.5 – 63.0', male20To30Kg: '54.0 – 66.0', femaleUnder20Kg: '49.0 – 60.0', female20To30Kg: '51.5 – 63.0' },
  { heightCm: 170, maleUnder20Kg: '52.5 – 64.5', male20To30Kg: '55.5 – 67.5', femaleUnder20Kg: '50.0 – 61.5', female20To30Kg: '52.5 – 64.5' },
  { heightCm: 173, maleUnder20Kg: '54.5 – 66.5', male20To30Kg: '57.5 – 70.0', femaleUnder20Kg: '52.0 – 63.5', female20To30Kg: '54.5 – 66.5' },
  { heightCm: 175, maleUnder20Kg: '56.0 – 68.5', male20To30Kg: '58.5 – 71.5', femaleUnder20Kg: '53.0 – 65.0', female20To30Kg: '56.0 – 68.5' },
  { heightCm: 178, maleUnder20Kg: '58.0 – 71.0', male20To30Kg: '61.0 – 74.0', femaleUnder20Kg: '55.0 – 67.0', female20To30Kg: '58.0 – 70.5' },
  { heightCm: 180, maleUnder20Kg: '59.0 – 72.5', male20To30Kg: '62.0 – 75.5', femaleUnder20Kg: '56.5 – 69.0', female20To30Kg: '59.0 – 72.5' },
  { heightCm: 183, maleUnder20Kg: '61.0 – 75.0', male20To30Kg: '64.5 – 78.5', femaleUnder20Kg: '58.0 – 71.0', female20To30Kg: '61.0 – 75.0' },
];

export const FITNESS_PLANS = [
  {
    level: 'Phase 1 · Foundation (Weeks 1–4)',
    target: 'Build aerobic base & joint resilience without shin splints',
    schedule: [
      'Running: 2.4 km steady jog 4 days/week (target under 13 min)',
      'Push-ups: 3 sets × 10–15 strict chest-to-fist reps',
      'Sit-ups / Plank: 3 × 20 crunches + 60-sec plank hold',
      'Pull-ups / Dead hangs: 3 × 30-sec bar hang + negatives',
    ],
  },
  {
    level: 'Phase 2 · Academy Readiness (Weeks 5–8)',
    target: 'Hit NDA / IMA / OTA Day-1 PT entry benchmarks',
    schedule: [
      'Running: 2.4 km timed run (< 10 min 30 sec) + 5 km weekend endurance run',
      'Push-ups & Squats: 4 sets × 20 push-ups + 4 × 25 squats',
      'Pull-ups: 8–10 strict overhand chin-above-bar reps',
      'GTO Agility: 5-metre shuttle sprints & 9-ft ditch jump practice',
    ],
  },
];

export const KNOCK_KNEES_GUIDE = {
  medicalCriterion:
    'During Special Medical Board (SMB), the candidate stands erect with knees lightly touching. If the inter-malleolar distance (gap between inner ankle bones) exceeds 5 cm, Genu Valgum (Knock Knees) is flagged.',
  selfCheckSteps: [
    'Stand barefoot on a flat, hard surface facing a full-length mirror with feet pointed straight ahead.',
    'Bring your knees together comfortably without forcing them into hyperextension.',
    'Have someone measure the gap between your medial malleoli (inner ankle protrusions) using a standard ruler.',
    'Gap ≤ 2–3 cm: Normal physiological alignment. Gap > 5 cm: Needs focused glute-medius strengthening & physiotherapy review.',
  ],
  correctiveDrills: [
    { name: 'Side-Lying Clamshells (with resistance band)', reps: '3 sets × 15 reps per side', purpose: 'Strengthens gluteus medius to pull femoral alignment outward.' },
    { name: 'Butterfly Stretch & Deep Sumo Squats', reps: '3 × 45s stretch + 3 × 12 squats', purpose: 'Releases tight inner thigh adductors and opens hip external rotation.' },
    { name: 'Pillow-Between-Knees Wall Sit', reps: '3 × 45 seconds', purpose: 'Trains neutral knee tracking under isometric load.' },
    { name: 'Single-Leg Balance on Barefoot Heel-Toe Line', reps: '3 × 30 seconds each leg', purpose: 'Improves ankle-knee-hip neuromuscular alignment.' },
  ],
};

export const FLAT_FEET_GUIDE = {
  medicalCriterion:
    'Medical boards differentiate between "Flexible Flat Feet" (where an arch appears when standing on tiptoes — often fit for non-infantry/select branches or cleared on AMB) and "Rigid / Pathological Pes Planus" with pain or structural tarsal coalition.',
  wetTestSteps: [
    'Wet the soles of both feet lightly with water and step onto a dry sheet of brown paper or dark tile.',
    'Observe the footprint: a healthy medial arch leaves a curved inward cutout along the inner middle third of the foot.',
    'Stand on your tiptoes in front of a mirror: if a distinct arch appears on tiptoe, your condition is flexible rather than rigid.',
  ],
  correctiveDrills: [
    { name: 'Towel Scrunches (Barefoot Toe Curls)', reps: '3 sets × 20 pulls per foot', purpose: 'Activates intrinsic plantar muscles that elevate the medial arch.' },
    { name: 'Short-Foot Domed Arch Exercise', reps: '3 × 10 holds (10 sec each)', purpose: 'Pulls ball of big toe toward heel without curling toes.' },
    { name: 'Slow Eccentric Calf Raises on Step', reps: '3 sets × 15 reps', purpose: 'Strengthens tibialis posterior, the primary dynamic arch supporter.' },
    { name: 'Barefoot Sand / Grass Walking', reps: '10–15 minutes thrice weekly', purpose: 'Natural proprioceptive stimulation across uneven terrain.' },
  ],
};
