import { SITE_IMAGES } from './images';

export interface PyqQuestion {
  id: string;
  exam: 'NDA' | 'CDS' | 'AFCAT' | 'OTA';
  year: number;
  subject: 'Maths' | 'English' | 'GK' | 'Reasoning';
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export const PYQ_BANK: PyqQuestion[] = [
  {
    id: 'pyq_1',
    exam: 'NDA',
    year: 2024,
    subject: 'Maths',
    question: 'If sin θ + cos θ = √2 cos θ (θ ≠ 90°), what is the value of tan θ?',
    options: ['√2 - 1', '√2 + 1', '1 / √2', '2 - √2'],
    correctIndex: 0,
    explanation: 'Divide both sides by cos θ: tan θ + 1 = √2 ⇒ tan θ = √2 - 1.',
  },
  {
    id: 'pyq_2',
    exam: 'NDA',
    year: 2024,
    subject: 'Maths',
    question: 'What is the derivative of ln(sec x + tan x) with respect to x?',
    options: ['sec x', 'cosec x', 'sec x · tan x', 'cos x'],
    correctIndex: 0,
    explanation: 'd/dx [ln(sec x + tan x)] = (sec x tan x + sec² x) / (sec x + tan x) = sec x.',
  },
  {
    id: 'pyq_3',
    exam: 'NDA',
    year: 2023,
    subject: 'GK',
    question: 'Which constitutional amendment lowered the voting age in India from 21 years to 18 years?',
    options: ['42nd Amendment', '44th Amendment', '61st Amendment', '73rd Amendment'],
    correctIndex: 2,
    explanation: 'The 61st Constitutional Amendment Act, 1988 (effective 1989) amended Article 326 to lower voting age from 21 to 18.',
  },
  {
    id: 'pyq_4',
    exam: 'NDA',
    year: 2023,
    subject: 'GK',
    question: 'Which phenomenon explains why the sky appears blue during a clear day?',
    options: ['Total internal reflection', 'Rayleigh scattering', 'Dispersion', 'Interference'],
    correctIndex: 1,
    explanation: 'Rayleigh scattering is inversely proportional to λ⁴; shorter blue wavelengths scatter far more strongly than red.',
  },
  {
    id: 'pyq_5',
    exam: 'CDS',
    year: 2024,
    subject: 'Maths',
    question: 'A train 180 m long passes a pole in 9 seconds. How long will it take to cross a 220 m platform?',
    options: ['18 seconds', '20 seconds', '22 seconds', '24 seconds'],
    correctIndex: 1,
    explanation: 'Speed = 180 / 9 = 20 m/s. Total distance = 180 + 220 = 400 m. Time = 400 / 20 = 20 seconds.',
  },
  {
    id: 'pyq_6',
    exam: 'CDS',
    year: 2024,
    subject: 'GK',
    question: 'Under which Article of the Constitution of India can the President promulgate an Ordinance when Parliament is not in session?',
    options: ['Article 72', 'Article 110', 'Article 123', 'Article 213'],
    correctIndex: 2,
    explanation: 'Article 123 empowers the President to promulgate ordinances; Article 213 grants parallel power to State Governors.',
  },
  {
    id: 'pyq_7',
    exam: 'CDS',
    year: 2023,
    subject: 'English',
    question: 'Choose the correct synonym of "RECALCITRANT":',
    options: ['Compliant', 'Obstinate', 'Ephemeral', 'Benevolent'],
    correctIndex: 1,
    explanation: '"Recalcitrant" describes someone stubbornly uncooperative or defiant of authority, synonymous with "obstinate".',
  },
  {
    id: 'pyq_8',
    exam: 'CDS',
    year: 2023,
    subject: 'GK',
    question: 'The "Zoji La" mountain pass connects which two regions?',
    options: ['Srinagar and Leh', 'Manali and Keylong', 'Gangtok and Tibet', 'Jammu and Srinagar'],
    correctIndex: 0,
    explanation: 'Zoji La on NH-1 connects Srinagar (Kashmir Valley) with Drass and Leh (Ladakh).',
  },
  {
    id: 'pyq_9',
    exam: 'OTA',
    year: 2024,
    subject: 'English',
    question: 'Identify the part with a grammatical error: "Scarcely had the platoon reached (A) / the ridge than (B) / heavy fog enveloped the valley. (C) / No error (D)"',
    options: ['Part (A)', 'Part (B)', 'Part (C)', 'No error (D)'],
    correctIndex: 1,
    explanation: '"Scarcely" and "Hardly" pair with "when" (or "before"), never "than". Replace "than" with "when".',
  },
  {
    id: 'pyq_10',
    exam: 'OTA',
    year: 2024,
    subject: 'GK',
    question: 'Who among the following founded the "Servants of India Society" in 1905?',
    options: ['Bal Gangadhar Tilak', 'Gopal Krishna Gokhale', 'Lala Lajpat Rai', 'Dadabhai Naoroji'],
    correctIndex: 1,
    explanation: 'Gopal Krishna Gokhale founded the Servants of India Society in Pune in 1905.',
  },
  {
    id: 'pyq_11',
    exam: 'OTA',
    year: 2023,
    subject: 'English',
    question: 'Select the meaning of the idiom "TO STEAL A MARCH ON":',
    options: [
      'To retreat quietly before dawn',
      'To gain an advantage over a rival secretly or ahead of time',
      'To inspect troops without notice',
      'To surrender strategic ground',
    ],
    correctIndex: 1,
    explanation: '"Steal a march on" is a classic military idiom meaning to gain an unexpected early advantage over a competitor.',
  },
  {
    id: 'pyq_12',
    exam: 'AFCAT',
    year: 2024,
    subject: 'Reasoning',
    question: 'Find the odd one out among the following Indian defence commands:',
    options: ['Western Air Command', 'Southern Naval Command', 'Central Army Command', 'Andaman & Nicobar Command'],
    correctIndex: 3,
    explanation: 'Andaman & Nicobar Command (ANC) is India\'s only tri-service theatre command; the other three are single-service commands.',
  },
  {
    id: 'pyq_13',
    exam: 'AFCAT',
    year: 2024,
    subject: 'Maths',
    question: 'A and B together can finish a task in 12 days, while A alone can do it in 20 days. In how many days can B alone finish the task?',
    options: ['24 days', '28 days', '30 days', '32 days'],
    correctIndex: 2,
    explanation: '1/B = 1/12 - 1/20 = (5 - 3)/60 = 2/60 = 1/30 ⇒ B takes 30 days.',
  },
  {
    id: 'pyq_14',
    exam: 'AFCAT',
    year: 2023,
    subject: 'GK',
    question: 'Which Indian Air Force rank is equivalent to the Indian Navy rank of "Captain"?',
    options: ['Wing Commander', 'Group Captain', 'Air Commodore', 'Squadron Leader'],
    correctIndex: 1,
    explanation: 'Group Captain (IAF) = Colonel (Army) = Captain (Navy). Wing Commander = Commander = Lt Colonel.',
  },
  {
    id: 'pyq_15',
    exam: 'AFCAT',
    year: 2023,
    subject: 'English',
    question: 'Choose the correct antonym of "AUDACIOUS":',
    options: ['Intrepid', 'Timid', 'Resolute', 'Gallant'],
    correctIndex: 1,
    explanation: '"Audacious" means daring or bold; its direct opposite is "timid".',
  },
  {
    id: 'pyq_16',
    exam: 'CDS',
    year: 2024,
    subject: 'Maths',
    question: 'If x + 1/x = 5, what is the value of x² + 1/x²?',
    options: ['21', '23', '25', '27'],
    correctIndex: 1,
    explanation: 'Squaring both sides: x² + 2 + 1/x² = 25 ⇒ x² + 1/x² = 23.',
  },
];

export interface MockTestQuestion {
  id: string;
  subject: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface MockTestSpec {
  id: string;
  title: string;
  exam: 'NDA' | 'CDS' | 'AFCAT' | 'OTA';
  durationMinutes: number;
  marksPerCorrect: number;
  negativeMarks: number;
  description: string;
  questions: MockTestQuestion[];
}

export const MOCK_TESTS: MockTestSpec[] = [
  {
    id: 'mock_afcat_sprint',
    title: 'AFCAT Integrated Officer Mock (12 Questions)',
    exam: 'AFCAT',
    durationMinutes: 15,
    marksPerCorrect: 3,
    negativeMarks: 1,
    description: 'Realistic AFCAT marking (+3 / -1) across Verbal, GK, Numerical Ability, and Military Reasoning.',
    questions: [
      {
        id: 'ma_1',
        subject: 'GK',
        question: 'Where is the headquarters of the Indian Air Force Training Command located?',
        options: ['Pune', 'Bengaluru', 'Nagpur', 'Gandhinagar'],
        correctIndex: 1,
        explanation: 'IAF Training Command HQ is in Bengaluru, Karnataka.',
      },
      {
        id: 'ma_2',
        subject: 'Numerical Ability',
        question: 'The average of 5 consecutive odd numbers is 27. What is the largest of these numbers?',
        options: ['29', '31', '33', '35'],
        correctIndex: 1,
        explanation: 'Middle number = 27, so sequence is 23, 25, 27, 29, 31. Largest = 31.',
      },
      {
        id: 'ma_3',
        subject: 'English',
        question: 'Choose the word closest in meaning to "METICULOUS":',
        options: ['Careless', 'Scrupulous', 'Hasty', 'Indifferent'],
        correctIndex: 1,
        explanation: '"Meticulous" means showing extreme attention to precision and detail, same as "scrupulous".',
      },
      {
        id: 'ma_4',
        subject: 'Reasoning',
        question: 'Complete the number series: 3, 8, 15, 24, 35, ?',
        options: ['44', '46', '48', '50'],
        correctIndex: 2,
        explanation: 'Pattern is n² - 1 for n = 2, 3, 4, 5, 6, 7 ⇒ 7² - 1 = 48.',
      },
      {
        id: 'ma_5',
        subject: 'GK',
        question: 'Which missile system is a joint venture between India (DRDO) and Russia (NPOM)?',
        options: ['Agni-V', 'BrahMos', 'Akash', 'Prithvi-II'],
        correctIndex: 1,
        explanation: 'BrahMos is a supersonic cruise missile developed jointly by DRDO (India) and NPO Mashinostroyenia (Russia).',
      },
      {
        id: 'ma_6',
        subject: 'Numerical Ability',
        question: 'A shopkeeper sells an item at ₹960 making a 20% profit. What was the cost price?',
        options: ['₹760', '₹780', '₹800', '₹820'],
        correctIndex: 2,
        explanation: 'CP = 960 / 1.20 = ₹800.',
      },
      {
        id: 'ma_7',
        subject: 'English',
        question: 'Fill in the blank: "The Squadron Leader insisted ______ inspecting the aircraft personally."',
        options: ['for', 'on', 'at', 'with'],
        correctIndex: 1,
        explanation: 'The verb "insist" takes the fixed preposition "on" followed by a gerund.',
      },
      {
        id: 'ma_8',
        subject: 'Reasoning',
        question: 'If "PILOT" is coded as "QJMOU" (+1 letter shift), how is "RADAR" coded?',
        options: ['SBEBS', 'SBDAS', 'SCBBS', 'QZCBR'],
        correctIndex: 0,
        explanation: 'Each letter shifts +1: R→S, A→B, D→E, A→B, R→S ⇒ SBEBS.',
      },
      {
        id: 'ma_9',
        subject: 'GK',
        question: 'Which strait separates India and Sri Lanka?',
        options: ['Malacca Strait', 'Palk Strait', 'Hormuz Strait', 'Bering Strait'],
        correctIndex: 1,
        explanation: 'The Palk Strait connects the Bay of Bengal with Palk Bay between Tamil Nadu and northern Sri Lanka.',
      },
      {
        id: 'ma_10',
        subject: 'Numerical Ability',
        question: 'If simple interest on ₹5,000 for 3 years is ₹900, what is the annual rate of interest?',
        options: ['5%', '6%', '7.5%', '8%'],
        correctIndex: 1,
        explanation: 'R = (900 × 100) / (5000 × 3) = 6%.',
      },
      {
        id: 'ma_11',
        subject: 'English',
        question: 'Select the correctly spelled word:',
        options: ['Lietenant', 'Lieutenant', 'Leutenant', 'Lieutennant'],
        correctIndex: 1,
        explanation: '"Lieutenant" is the correct spelling.',
      },
      {
        id: 'ma_12',
        subject: 'Reasoning',
        question: 'Pointing to a photograph, Major Verma said, "He is the only son of my father\'s only daughter." How is the boy related to Major Verma (male)?',
        options: ['Son', 'Nephew', 'Brother', 'Cousin'],
        correctIndex: 1,
        explanation: 'Father\'s only daughter = Major Verma\'s sister; her son is Major Verma\'s nephew.',
      },
    ],
  },
  {
    id: 'mock_cds_ota',
    title: 'CDS / OTA Combined English & GK Mock (10 Questions)',
    exam: 'OTA',
    durationMinutes: 12,
    marksPerCorrect: 1,
    negativeMarks: 0.33,
    description: 'UPSC-style precision test for OTA & CDS aspirants with +1 / -0.33 scoring.',
    questions: [
      {
        id: 'mo_1',
        subject: 'GK',
        question: 'Which schedule of the Indian Constitution lists the allocation of seats in the Rajya Sabha?',
        options: ['Third Schedule', 'Fourth Schedule', 'Sixth Schedule', 'Eighth Schedule'],
        correctIndex: 1,
        explanation: 'The Fourth Schedule deals with allocation of seats in the Council of States (Rajya Sabha).',
      },
      {
        id: 'mo_2',
        subject: 'English',
        question: 'Choose the antonym of "PRAGMATIC":',
        options: ['Practical', 'Realistic', 'Idealistic', 'Sensible'],
        correctIndex: 2,
        explanation: '"Pragmatic" means grounded in practical reality; "idealistic" is its antonym.',
      },
      {
        id: 'mo_3',
        subject: 'GK',
        question: 'Which vitamin deficiency causes night blindness (nyctalopia)?',
        options: ['Vitamin A', 'Vitamin B12', 'Vitamin C', 'Vitamin D'],
        correctIndex: 0,
        explanation: 'Vitamin A (retinol) is essential for rhodopsin synthesis in retinal rod cells.',
      },
      {
        id: 'mo_4',
        subject: 'GK',
        question: 'The Tropic of Cancer passes through how many Indian states?',
        options: ['6', '7', '8', '9'],
        correctIndex: 2,
        explanation: '8 states: Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura, and Mizoram.',
      },
      {
        id: 'mo_5',
        subject: 'English',
        question: 'Select the passive voice: "The Commandant inspected the parade."',
        options: [
          'The parade is inspected by the Commandant.',
          'The parade was inspected by the Commandant.',
          'The parade had been inspected by the Commandant.',
          'The Commandant was inspecting the parade.',
        ],
        correctIndex: 1,
        explanation: 'Simple past active converts to "was/were + past participle".',
      },
      {
        id: 'mo_6',
        subject: 'GK',
        question: 'Who was the first Indian Chief of Army Staff of independent India?',
        options: ['Field Marshal Sam Manekshaw', 'Field Marshal K. M. Cariappa', 'General K. S. Thimayya', 'General Rajendrasinhji'],
        correctIndex: 1,
        explanation: 'General (later Field Marshal) K. M. Cariappa took over as the first Indian Commander-in-Chief on 15 January 1949 (Army Day).',
      },
      {
        id: 'mo_7',
        subject: 'English',
        question: 'One-word substitution for "One who is indifferent to pleasure or pain":',
        options: ['Cynic', 'Stoic', 'Ascetic', 'Altruist'],
        correctIndex: 1,
        explanation: 'A "Stoic" endures pain or hardship without showing feelings or complaining.',
      },
      {
        id: 'mo_8',
        subject: 'GK',
        question: 'Which unit is used to measure the refractive power of a lens?',
        options: ['Candela', 'Dioptre', 'Lux', 'Hertz'],
        correctIndex: 1,
        explanation: 'Power P = 1 / focal length (in metres), measured in Dioptres (D).',
      },
      {
        id: 'mo_9',
        subject: 'English',
        question: 'Fill in the blank: "Neither the cadets nor the instructor ______ aware of the route change."',
        options: ['were', 'was', 'are', 'have been'],
        correctIndex: 1,
        explanation: 'With "neither...nor", the verb agrees with the nearer subject ("the instructor", singular) ⇒ "was".',
      },
      {
        id: 'mo_10',
        subject: 'GK',
        question: 'Where is the Indian Naval Academy located?',
        options: ['Kochi', 'Visakhapatnam', 'Ezhimala', 'Karwar'],
        correctIndex: 2,
        explanation: 'INA is located at Ezhimala in Kannur district, Kerala.',
      },
    ],
  },
  {
    id: 'mock_nda_core',
    title: 'NDA Core Maths & GAT Diagnostic (10 Questions)',
    exam: 'NDA',
    durationMinutes: 15,
    marksPerCorrect: 2.5,
    negativeMarks: 0.83,
    description: 'High-yield NDA diagnostic mixing Calculus, Trigonometry, Physics & Polity.',
    questions: [
      {
        id: 'mn_1',
        subject: 'Maths',
        question: 'What is the value of ∫₀^(π/2) sin²x dx?',
        options: ['π/2', 'π/4', 'π/8', '1'],
        correctIndex: 1,
        explanation: 'Using King\'s property I = ∫₀^(π/2) cos²x dx ⇒ 2I = ∫₀^(π/2) 1 dx = π/2 ⇒ I = π/4.',
      },
      {
        id: 'mn_2',
        subject: 'Maths',
        question: 'How many 3-digit numbers can be formed from digits 1, 2, 3, 4, 5 without repetition?',
        options: ['60', '100', '120', '125'],
        correctIndex: 0,
        explanation: '5 × 4 × 3 = 60.',
      },
      {
        id: 'mn_3',
        subject: 'Physics',
        question: 'Escape velocity on Earth is approximately 11.2 km/s. Does it depend on the mass of the launched satellite?',
        options: ['Yes, directly proportional', 'Yes, inversely proportional', 'No, independent of satellite mass', 'Only in polar orbits'],
        correctIndex: 2,
        explanation: 'v_e = √(2GM/R), which depends only on planet mass M and radius R.',
      },
      {
        id: 'mn_4',
        subject: 'Maths',
        question: 'If A is a 3×3 matrix with |A| = 4, what is |2A|?',
        options: ['8', '16', '32', '64'],
        correctIndex: 2,
        explanation: '|kA| = kⁿ |A| = 2³ × 4 = 8 × 4 = 32.',
      },
      {
        id: 'mn_5',
        subject: 'GK',
        question: 'Which river is known as the "Dakshin Ganga"?',
        options: ['Krishna', 'Kaveri', 'Godavari', 'Mahanadi'],
        correctIndex: 2,
        explanation: 'Godavari is India\'s second-longest river and is called Dakshin Ganga.',
      },
      {
        id: 'mn_6',
        subject: 'Physics',
        question: 'A concave lens always forms an image that is:',
        options: ['Real and inverted', 'Virtual, erect and diminished', 'Virtual, erect and magnified', 'Real and same size'],
        correctIndex: 1,
        explanation: 'A diverging (concave) lens produces a virtual, upright, diminished image for any real object.',
      },
      {
        id: 'mn_7',
        subject: 'English',
        question: 'Choose the synonym of "INTREPID":',
        options: ['Fearless', 'Cautious', 'Doubtful', 'Submissive'],
        correctIndex: 0,
        explanation: '"Intrepid" means fearless and adventurous.',
      },
      {
        id: 'mn_8',
        subject: 'Maths',
        question: 'The sum of infinite geometric series 1 + 1/2 + 1/4 + 1/8 + ... is:',
        options: ['1.5', '2', '2.5', '4'],
        correctIndex: 1,
        explanation: 'S∞ = a / (1 - r) = 1 / (1 - 1/2) = 2.',
      },
      {
        id: 'mn_9',
        subject: 'GK',
        question: 'Who administers the oath of office to the President of India?',
        options: ['Prime Minister', 'Speaker of Lok Sabha', 'Chief Justice of India', 'Vice President'],
        correctIndex: 2,
        explanation: 'Under Article 60, the Chief Justice of India administers the Presidential oath.',
      },
      {
        id: 'mn_10',
        subject: 'Maths',
        question: 'What is the angle between vectors i + j and i - j?',
        options: ['0°', '45°', '60°', '90°'],
        correctIndex: 3,
        explanation: 'Dot product = (1)(1) + (1)(-1) = 0 ⇒ vectors are orthogonal (90°).',
      },
    ],
  },
];

export const SSB_OLQS = [
  { factor: 'Factor I · Planning & Organising', qualities: ['Effective Intelligence', 'Reasoning Ability', 'Organising Ability', 'Power of Expression'] },
  { factor: 'Factor II · Social Adjustment', qualities: ['Social Adaptability', 'Cooperation', 'Sense of Responsibility'] },
  { factor: 'Factor III · Social Effectiveness', qualities: ['Initiative', 'Self Confidence', 'Speed of Decision', 'Ability to Influence the Group', 'Liveliness'] },
  { factor: 'Factor IV · Dynamic', qualities: ['Determination', 'Courage', 'Stamina'] },
];

export const PPDT_SCENES = [
  {
    id: 'ppdt_bridge',
    title: 'Scene 01 · River Bridge & Two Youths',
    image: SITE_IMAGES.ppdtRiverBridge,
    promptContext: 'Two young individuals standing near an old stone river bridge with a bicycle in misty hilly terrain.',
    guidance: 'Identify central character (age/sex/mood), define what led up to the situation (e.g., flooded culvert inspection, rural outreach, cycle trek), concrete action steps, and a realistic outcome.',
  },
  {
    id: 'ppdt_gto',
    title: 'Scene 02 · Field Obstacle Briefing',
    image: SITE_IMAGES.ssbGtoObstacle,
    promptContext: 'An outdoor training obstacle field with wooden walls, ropes, and brick beams at dawn.',
    guidance: 'Avoid generic "won the gold medal" plots. Focus on teamwork, planning safety drills, or training junior cadets systematically.',
  },
];

export const TAT_SCENES = [
  {
    id: 'tat_window',
    title: 'TAT Card 01 · Evening Study & Rain Window',
    image: SITE_IMAGES.tatStudyWindow,
    promptContext: 'A young student standing near a rain-streaked window in a study room with open books on the desk, gazing toward distant peaks.',
    guidance: 'Show self-reflection translated into disciplined action — e.g., preparing a community disaster relief plan, solving an academic setback, or planning a college expedition.',
  },
  {
    id: 'tat_academy',
    title: 'TAT Card 02 · Dawn Parade Ground',
    image: SITE_IMAGES.academyNdaQuadrangle,
    promptContext: 'Historic sandstone academy building overlooking a morning parade ground with cadets marching.',
    guidance: 'Focus on leadership responsibility, mentoring peers, or coordinating an institutional event rather than passive admiration.',
  },
];

export const WAT_WORDS = [
  'COURAGE',
  'DELAY',
  'RESPONSIBILITY',
  'FAILURE',
  'TEAMWORK',
  'FEAR',
  'DECISION',
  'CRITICISM',
  'LEADERSHIP',
  'LONELY',
  'DISCIPLINE',
  'RISK',
  'HONESTY',
  'PRESSURE',
  'DUTY',
  'CONFLICT',
];

export const SRT_SITUATIONS = [
  {
    id: 'srt_1',
    situation: 'While travelling to your SSB centre by train, you realise your wallet containing your call-up letter copy and cash is missing 2 hours before arrival. What will you do?',
    tip: 'Show composure, use digital backup/railways helpline, inform TTE/GRP, and arrange reporting without panic.',
  },
  {
    id: 'srt_2',
    situation: 'You are leading a college trekking group of 12 students when sudden fog reduces visibility and one teammate sprains an ankle. What will you do?',
    tip: 'Prioritise first-aid & warmth, halt movement safely, contact local base/forest post, and delegate buddy roles.',
  },
  {
    id: 'srt_3',
    situation: 'Two days before your final semester exam, your younger sibling falls ill with high fever while your parents are out of station. What will you do?',
    tip: 'Take immediate medical care action, coordinate with a trusted relative/neighbour, and manage study revision alongside.',
  },
  {
    id: 'srt_4',
    situation: 'During a group task, one loud teammate repeatedly interrupts others and insists on an unsafe shortcut. What will you do?',
    tip: 'Stay calm, acknowledge enthusiasm, calmly demonstrate the risk with facts, and rally the team around a safe workable plan.',
  },
  {
    id: 'srt_5',
    situation: 'While cycling home at dusk, you see an elderly pedestrian hit by a speeding motorcycle that flees the scene. What will you do?',
    tip: 'Call 108/112 ambulance, secure the injured person off the road safely, note vehicle details if visible, and inform family.',
  },
  {
    id: 'srt_6',
    situation: 'You discover an error in a project report your team submitted yesterday to the head of department. What will you do?',
    tip: 'Own accountability immediately, prepare the corrected annexure, brief teammates, and inform the HOD proactively.',
  },
];
