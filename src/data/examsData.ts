export type ExamId = 'nda' | 'cds' | 'afcat' | 'ota';

export interface ExamPaper {
  paperName: string;
  duration: string;
  questions: string;
  maxMarks: string;
  negativeMarking: string;
  notes: string;
}

export interface SyllabusTopic {
  id: string;
  title: string;
  weightage: 'High' | 'Medium' | 'Foundational';
  subtopics: string[];
}

export interface SyllabusGroup {
  subject: string;
  examIds: ExamId[];
  topics: SyllabusTopic[];
}

export interface CutoffRow {
  cycle: string;
  writtenCutoff: string;
  finalCutoff: string;
  notes: string;
}

export interface ExamSpec {
  id: ExamId;
  shortName: string;
  fullName: string;
  conductingBody: string;
  tagline: string;
  frequency: string;
  academies: string[];
  ageRule: string;
  educationRule: string;
  ssbMarks: string;
  highlights: string[];
  papers: ExamPaper[];
  syllabusGroups: SyllabusGroup[];
  cutoffs: CutoffRow[];
  officialUrl: string;
  officialLabel: string;
}

export const SYLLABUS_GROUPS: SyllabusGroup[] = [
  {
    subject: 'Mathematics (NDA / CDS IMA-INA-AFA)',
    examIds: ['nda', 'cds'],
    topics: [
      {
        id: 'math_trig',
        title: 'Trigonometry, Heights & Distances',
        weightage: 'High',
        subtopics: ['Trigonometric identities', 'Inverse circular functions', 'Properties of triangles', 'Heights and distances'],
      },
      {
        id: 'math_calc',
        title: 'Differential & Integral Calculus (NDA)',
        weightage: 'High',
        subtopics: ['Limits & continuity', 'Derivatives & maxima/minima', 'Definite & indefinite integrals', 'Area under curves'],
      },
      {
        id: 'math_alg',
        title: 'Algebra, Matrices & Determinants',
        weightage: 'High',
        subtopics: ['Quadratic equations', 'Complex numbers', 'Permutations & combinations', 'Matrices, determinants & linear systems'],
      },
      {
        id: 'math_geom',
        title: 'Coordinate Geometry, Vectors & Mensuration',
        weightage: 'Medium',
        subtopics: ['Straight lines & circles', 'Conic sections (NDA)', '2D/3D mensuration & volume (CDS)', 'Vector algebra'],
      },
      {
        id: 'math_arith',
        title: 'Number System, Percentage, Profit & Time-Work (CDS)',
        weightage: 'High',
        subtopics: ['Divisibility & remainders', 'Time, speed & distance', 'Compound interest & ratios', 'Data interpretation'],
      },
      {
        id: 'math_prob',
        title: 'Statistics & Probability',
        weightage: 'Foundational',
        subtopics: ['Mean, median, mode & variance', 'Conditional probability', 'Bayes theorem basics'],
      },
    ],
  },
  {
    subject: 'English & Verbal Ability (All Officer Entries)',
    examIds: ['nda', 'cds', 'afcat', 'ota'],
    topics: [
      {
        id: 'eng_gram',
        title: 'Spotting Errors & Sentence Improvement',
        weightage: 'High',
        subtopics: ['Subject-verb concord', 'Tenses & conditionals', 'Prepositions & phrasal verbs', 'Active-passive & direct-indirect'],
      },
      {
        id: 'eng_comp',
        title: 'Reading Comprehension & Cloze Test',
        weightage: 'High',
        subtopics: ['Main idea inference', 'Tone & author intent', 'Contextual vocabulary', 'Para-jumbles (S1–S6)'],
      },
      {
        id: 'eng_vocab',
        title: 'Synonyms, Antonyms & Idioms',
        weightage: 'Medium',
        subtopics: ['Contextual antonyms', 'High-frequency defence/editorial vocabulary', 'Idioms & one-word substitutions'],
      },
    ],
  },
  {
    subject: 'General Knowledge & Science (NDA GAT / CDS / OTA)',
    examIds: ['nda', 'cds', 'afcat', 'ota'],
    topics: [
      {
        id: 'gk_polity',
        title: 'Indian Polity, Constitution & Governance',
        weightage: 'High',
        subtopics: ['Fundamental Rights & DPSP', 'Parliament & President powers', 'Judiciary & constitutional bodies', 'Panchayati Raj'],
      },
      {
        id: 'gk_hist',
        title: 'Modern Indian History & Freedom Struggle',
        weightage: 'High',
        subtopics: ['1857 to 1947 nationalist movements', 'Socio-religious reforms', 'Constitutional acts', 'Ancient & medieval culture'],
      },
      {
        id: 'gk_geo',
        title: 'Physical & Indian Geography',
        weightage: 'Medium',
        subtopics: ['Monsoon, soils & river systems', 'Mountain passes & strategic borders', 'Ocean currents & atmosphere'],
      },
      {
        id: 'gk_sci',
        title: 'Physics, Chemistry & Biology (NCERT Class 9–12)',
        weightage: 'High',
        subtopics: ['Optics, electricity & mechanics', 'Acids, bases, metals & polymers', 'Human physiology, nutrition & diseases'],
      },
      {
        id: 'gk_def',
        title: 'Defence Current Affairs & Exercises',
        weightage: 'Medium',
        subtopics: ['Tri-service joint exercises', 'Indigenous platforms & DRDO missiles', 'Awards, summits & appointments'],
      },
    ],
  },
  {
    subject: 'Numerical Ability & Military Reasoning (AFCAT)',
    examIds: ['afcat'],
    topics: [
      {
        id: 'afc_num',
        title: 'AFCAT Quantitative Speed Maths',
        weightage: 'High',
        subtopics: ['Decimal fractions & simplification', 'Time & work, pipes & cisterns', 'Boats, trains & averages', 'Simple & compound interest'],
      },
      {
        id: 'afc_reas',
        title: 'Spatial Reasoning & Military Aptitude',
        weightage: 'High',
        subtopics: ['Venn diagrams & odd-one-out', 'Dot situation & spatial rotation', 'Pattern completion & series', 'Coding-decoding'],
      },
      {
        id: 'afc_gk',
        title: 'AFCAT Aviation & Static General Awareness',
        weightage: 'Foundational',
        subtopics: ['IAF squadrons & aircraft fleet', 'Sports trophies & defence history', 'Important books, days & geography'],
      },
    ],
  },
];

export const EXAMS_DATA: Record<ExamId, ExamSpec> = {
  nda: {
    id: 'nda',
    shortName: 'NDA',
    fullName: 'National Defence Academy & Naval Academy Examination',
    conductingBody: 'Union Public Service Commission (UPSC)',
    tagline: 'Entry directly after Class 12 into the tri-service cradle of leadership at Khadakwasla.',
    frequency: 'Twice yearly (NDA I in April · NDA II in September)',
    academies: ['National Defence Academy, Khadakwasla (Army, Navy, Air Force)', 'Indian Naval Academy, Ezhimala (10+2 B.Tech)'],
    ageRule: '16.5 to 19.5 years at commencement of course (unmarried male & female candidates).',
    educationRule: '10+2 pass/appearing (Any stream for Army; Physics, Chemistry & Maths mandatory for Air Force & Navy).',
    ssbMarks: '900 Marks (Stage I Screening + Stage II 5-day SSB Assessment)',
    highlights: [
      'Both Mathematics (Paper I) and GAT (Paper II) require a minimum sectional qualifying score (typically 25%).',
      'GAT carries 600 marks out of 900 written marks — English + Science + Polity/History determine high merit ranks.',
      'Three years of joint training at NDA followed by one year at IMA, INA, or AFA before commissioning.',
      'Permanent Commission across all three services from day one of commissioning.',
    ],
    papers: [
      {
        paperName: 'Paper I — Mathematics',
        duration: '2.5 Hours',
        questions: '120 MCQs',
        maxMarks: '300',
        negativeMarking: '-0.83 (-1/3rd per wrong)',
        notes: '2.5 marks per correct answer; Class 11–12 NCERT + analytical speed.',
      },
      {
        paperName: 'Paper II — General Ability Test (Part A: English)',
        duration: '2.5 Hours (Combined)',
        questions: '50 MCQs',
        maxMarks: '200',
        negativeMarking: '-1.33 (-1/3rd per wrong)',
        notes: '4 marks per correct answer; high-yield grammar, vocabulary & comprehension.',
      },
      {
        paperName: 'Paper II — General Ability Test (Part B: GK & Science)',
        duration: '2.5 Hours (Combined)',
        questions: '100 MCQs',
        maxMarks: '400',
        negativeMarking: '-1.33 (-1/3rd per wrong)',
        notes: '4 marks per correct answer; Physics (~25 Qs), Chem/Bio (~25 Qs), Humanities/CA (~50 Qs).',
      },
    ],
    syllabusGroups: SYLLABUS_GROUPS.filter((g) => g.examIds.includes('nda')),
    cutoffs: [
      { cycle: 'NDA I 2024', writtenCutoff: '291 / 900', finalCutoff: '654 / 1800', notes: 'Min 25% per paper' },
      { cycle: 'NDA II 2023', writtenCutoff: '292 / 900', finalCutoff: '656 / 1800', notes: 'Min 25% per paper' },
      { cycle: 'NDA I 2023', writtenCutoff: '301 / 900', finalCutoff: '667 / 1800', notes: 'Min 25% per paper' },
      { cycle: 'NDA II 2022', writtenCutoff: '316 / 900', finalCutoff: '688 / 1800', notes: 'Min 25% per paper' },
    ],
    officialUrl: 'https://upsc.gov.in',
    officialLabel: 'UPSC Official Portal (upsc.gov.in)',
  },
  cds: {
    id: 'cds',
    shortName: 'CDS',
    fullName: 'Combined Defence Services Examination (IMA, INA, AFA, OTA)',
    conductingBody: 'Union Public Service Commission (UPSC)',
    tagline: 'Premier graduate entry into Permanent and Short Service Commissions across Army, Navy & Air Force.',
    frequency: 'Twice yearly (CDS I in April · CDS II in September)',
    academies: ['IMA Dehradun', 'INA Ezhimala', 'AFA Dundigal', 'OTA Chennai'],
    ageRule: 'IMA/INA: 19–24 yrs · AFA: 20–24 yrs (26 with CPL) · OTA: 19–25 yrs at course start.',
    educationRule: 'Any degree for IMA/OTA; B.E./B.Tech for INA; Degree + 10+2 Physics & Maths (or B.Tech) for AFA.',
    ssbMarks: '300 Marks (IMA/INA/AFA) · 200 Marks (OTA)',
    highlights: [
      '20% minimum qualifying threshold in EACH individual paper (English, GK, Elementary Maths).',
      'OTA candidates write only English and General Knowledge (200 marks total; no Elementary Mathematics paper).',
      'Final-year students graduating before course commencement are eligible to appear.',
      'No percentage cutoff in graduation marks for appearing in UPSC CDS written examination.',
    ],
    papers: [
      {
        paperName: 'Paper I — English',
        duration: '2 Hours',
        questions: '120 MCQs',
        maxMarks: '100',
        negativeMarking: '-0.27 (-1/3rd per wrong)',
        notes: 'Mandatory for IMA, INA, AFA & OTA.',
      },
      {
        paperName: 'Paper II — General Knowledge',
        duration: '2 Hours',
        questions: '120 MCQs',
        maxMarks: '100',
        negativeMarking: '-0.27 (-1/3rd per wrong)',
        notes: 'Mandatory for IMA, INA, AFA & OTA; NCERT + Polity + Defence CA.',
      },
      {
        paperName: 'Paper III — Elementary Mathematics',
        duration: '2 Hours',
        questions: '100 MCQs',
        maxMarks: '100',
        negativeMarking: '-0.33 (-1/3rd per wrong)',
        notes: 'Required ONLY for IMA, INA, and AFA (excluded for OTA).',
      },
    ],
    syllabusGroups: SYLLABUS_GROUPS.filter((g) => g.examIds.includes('cds')),
    cutoffs: [
      { cycle: 'CDS I 2024', writtenCutoff: 'IMA 126 · INA 115 · AFA 139 · OTA 86', finalCutoff: 'IMA 254 · OTA 170', notes: 'Estimated/UPSC trend' },
      { cycle: 'CDS II 2023', writtenCutoff: 'IMA 134 · INA 124 · AFA 146 · OTA 95', finalCutoff: 'IMA 262 · OTA 178', notes: '20% per subject required' },
      { cycle: 'CDS I 2023', writtenCutoff: 'IMA 130 · INA 118 · AFA 140 · OTA 90', finalCutoff: 'IMA 259 · OTA 174', notes: '20% per subject required' },
    ],
    officialUrl: 'https://upsc.gov.in',
    officialLabel: 'UPSC Official Portal (upsc.gov.in)',
  },
  afcat: {
    id: 'afcat',
    shortName: 'AFCAT',
    fullName: 'Air Force Common Admission Test',
    conductingBody: 'Indian Air Force (IAF)',
    tagline: 'Computer-based officer selection into IAF Flying, Ground Duty (Technical) & Ground Duty (Non-Technical).',
    frequency: 'Twice yearly (AFCAT 1 in February · AFCAT 2 in August)',
    academies: ['Air Force Academy (AFA), Dundigal', 'Air Force Technical College (AFTC), Bengaluru'],
    ageRule: 'Flying: 20–24 yrs (26 with CPL) · Ground Duty (Tech & Non-Tech): 20–26 yrs.',
    educationRule: 'Min 60% in Graduation (plus 50% each in 10+2 Physics & Maths for Flying and Ground Duty Technical).',
    ssbMarks: 'AFSB 5-Day Assessment + CPSS (Computerised Pilot Selection System for Flying Branch)',
    highlights: [
      'Single 2-hour computer-based test of 100 questions (300 marks): +3 for correct, -1 for wrong.',
      'CPSS is a once-in-a-lifetime test for Flying Branch applicants — clearing CPSS is mandatory for pilot commissioning.',
      'Separate EKT (Engineering Knowledge Test) was merged/streamlined in recent cycles; check current IAF notification.',
      'Equal opportunity for unmarried male and female graduates across Flying and Ground Duty branches.',
    ],
    papers: [
      {
        paperName: 'AFCAT Online CBT (Verbal, GK, Numerical, Reasoning)',
        duration: '2 Hours',
        questions: '100 MCQs',
        maxMarks: '300',
        negativeMarking: '-1.00 (-1/3rd per wrong)',
        notes: '+3 marks per question; high accuracy in Reasoning & Numerical Ability drives 170+ scores.',
      },
    ],
    syllabusGroups: SYLLABUS_GROUPS.filter((g) => g.examIds.includes('afcat')),
    cutoffs: [
      { cycle: 'AFCAT 2 2024', writtenCutoff: '140 / 300', finalCutoff: 'Merit-based post AFSB & Medical', notes: 'Single normalized cutoff' },
      { cycle: 'AFCAT 1 2024', writtenCutoff: '137 / 300', finalCutoff: 'Merit-based post AFSB & Medical', notes: 'Normalization across shifts' },
      { cycle: 'AFCAT 2 2023', writtenCutoff: '151 / 300', finalCutoff: 'Merit-based post AFSB & Medical', notes: 'Normalization across shifts' },
      { cycle: 'AFCAT 1 2023', writtenCutoff: '155 / 300', finalCutoff: 'Merit-based post AFSB & Medical', notes: 'Normalization across shifts' },
    ],
    officialUrl: 'https://afcat.cdac.in',
    officialLabel: 'IAF AFCAT Portal (afcat.cdac.in)',
  },
  ota: {
    id: 'ota',
    shortName: 'OTA',
    fullName: 'Officers Training Academy (Short Service Commission)',
    conductingBody: 'UPSC (via CDS) · Training at OTA Chennai',
    tagline: 'Direct 49-week Army leadership pathway for Men & Women graduates — zero Mathematics written paper.',
    frequency: 'Twice yearly via CDS I & CDS II (Courses commence April & October)',
    academies: ['Officers Training Academy, Chennai (St. Thomas Mount)'],
    ageRule: '19 to 25 years at commencement of course (unmarried Male & Female graduates).',
    educationRule: 'Graduation degree in any discipline from a recognised university (no minimum percentage bar).',
    ssbMarks: '200 Marks (Combined 200 Written + 200 SSB = 400 Total Merit)',
    highlights: [
      'Only two written papers: English (100 marks) and General Knowledge (100 marks) — ideal for Arts, Commerce, Law & Bio graduates.',
      'Short Service Commission of 10 years (extendable to 14 years) with eligibility to opt for Permanent Commission.',
      'Intensive 49-week officer grooming at OTA Chennai leading to Lieutenant commissioning in Indian Army.',
      'Primary UPSC written route for Women Army Officer aspirants.',
    ],
    papers: [
      {
        paperName: 'Paper I — English',
        duration: '2 Hours',
        questions: '120 MCQs',
        maxMarks: '100',
        negativeMarking: '-0.27 (-1/3rd per wrong)',
        notes: 'Target 65–75 marks via grammar accuracy, comprehension & cloze passages.',
      },
      {
        paperName: 'Paper II — General Knowledge',
        duration: '2 Hours',
        questions: '120 MCQs',
        maxMarks: '100',
        negativeMarking: '-0.27 (-1/3rd per wrong)',
        notes: 'Target 40–50 marks via Class 9–10 Science, Indian Polity, Modern History & Defence CA.',
      },
    ],
    syllabusGroups: SYLLABUS_GROUPS.filter((g) => g.examIds.includes('ota')),
    cutoffs: [
      { cycle: 'CDS I 2024 (OTA)', writtenCutoff: '86 / 200', finalCutoff: '170 / 400', notes: 'Men & Women combined written' },
      { cycle: 'CDS II 2023 (OTA)', writtenCutoff: '95 / 200', finalCutoff: '178 / 400', notes: '20% per paper mandatory' },
      { cycle: 'CDS I 2023 (OTA)', writtenCutoff: '90 / 200', finalCutoff: '174 / 400', notes: '20% per paper mandatory' },
    ],
    officialUrl: 'https://joinindianarmy.nic.in',
    officialLabel: 'Join Indian Army (joinindianarmy.nic.in)',
  },
};

export interface CareerEntryOption {
  id: string;
  name: string;
  service: 'Army' | 'Navy' | 'Air Force' | 'Tri-Service';
  commission: 'Permanent Commission' | 'Short Service Commission';
  minEducation: '10+2' | 'Any Graduation' | 'B.Tech / Engineering';
  requiresPcm102: boolean;
  womenEligible: boolean;
  ageRange: string;
  examPath: string;
  pageId: string;
  summary: string;
}

export const CAREER_ENTRIES: CareerEntryOption[] = [
  {
    id: 'nda_army',
    name: 'NDA (Army Wing)',
    service: 'Army',
    commission: 'Permanent Commission',
    minEducation: '10+2',
    requiresPcm102: false,
    womenEligible: true,
    ageRange: '16.5 – 19.5 yrs',
    examPath: 'UPSC NDA Written + SSB',
    pageId: 'nda',
    summary: 'Open to 10+2 candidates from any stream (Arts, Commerce, Science) for Permanent Commission in the Indian Army.',
  },
  {
    id: 'nda_af_navy',
    name: 'NDA (Air Force & Naval Wings)',
    service: 'Tri-Service',
    commission: 'Permanent Commission',
    minEducation: '10+2',
    requiresPcm102: true,
    womenEligible: true,
    ageRange: '16.5 – 19.5 yrs',
    examPath: 'UPSC NDA Written + SSB (+ CPSS for Flying)',
    pageId: 'nda',
    summary: 'Requires 10+2 Physics & Mathematics. Trains cadets at Khadakwasla before specialisation at INA Ezhimala or AFA Dundigal.',
  },
  {
    id: 'cds_ima',
    name: 'CDS — Indian Military Academy (IMA)',
    service: 'Army',
    commission: 'Permanent Commission',
    minEducation: 'Any Graduation',
    requiresPcm102: false,
    womenEligible: false,
    ageRange: '19 – 24 yrs',
    examPath: 'UPSC CDS (English, GK, Maths) + SSB',
    pageId: 'cds',
    summary: 'Direct Permanent Commission into Indian Army regiments after 18 months of officer training at IMA Dehradun.',
  },
  {
    id: 'cds_ota',
    name: 'CDS — Officers Training Academy (OTA)',
    service: 'Army',
    commission: 'Short Service Commission',
    minEducation: 'Any Graduation',
    requiresPcm102: false,
    womenEligible: true,
    ageRange: '19 – 25 yrs',
    examPath: 'UPSC CDS (English + GK only) + SSB',
    pageId: 'ota',
    summary: 'Open to both Men and Women graduates from any stream without a Maths written paper; 49-week training at Chennai.',
  },
  {
    id: 'cds_ina',
    name: 'CDS — Indian Naval Academy (INA)',
    service: 'Navy',
    commission: 'Permanent Commission',
    minEducation: 'B.Tech / Engineering',
    requiresPcm102: true,
    womenEligible: false,
    ageRange: '19 – 24 yrs',
    examPath: 'UPSC CDS (English, GK, Maths) + SSB',
    pageId: 'cds',
    summary: 'Executive & Naval engineering officer track at INA Ezhimala for B.E./B.Tech graduates.',
  },
  {
    id: 'afcat_flying',
    name: 'AFCAT — Flying Branch',
    service: 'Air Force',
    commission: 'Short Service Commission',
    minEducation: 'Any Graduation',
    requiresPcm102: true,
    womenEligible: true,
    ageRange: '20 – 24 yrs (26 with CPL)',
    examPath: 'IAF AFCAT CBT + AFSB + CPSS',
    pageId: 'afcat',
    summary: 'Fighter, Transport, and Helicopter pilot commissioning for graduates with 10+2 Physics & Maths (50% PCM / 60% grad).',
  },
  {
    id: 'afcat_tech',
    name: 'AFCAT — Ground Duty (Technical)',
    service: 'Air Force',
    commission: 'Permanent Commission',
    minEducation: 'B.Tech / Engineering',
    requiresPcm102: true,
    womenEligible: true,
    ageRange: '20 – 26 yrs',
    examPath: 'IAF AFCAT CBT + AFSB',
    pageId: 'afcat',
    summary: 'Aeronautical Engineering (Electronics / Mechanical) leadership at AFTC Bengaluru for engineering graduates.',
  },
  {
    id: 'afcat_nontech',
    name: 'AFCAT — Ground Duty (Non-Technical)',
    service: 'Air Force',
    commission: 'Short Service Commission',
    minEducation: 'Any Graduation',
    requiresPcm102: false,
    womenEligible: true,
    ageRange: '20 – 26 yrs',
    examPath: 'IAF AFCAT CBT + AFSB',
    pageId: 'afcat',
    summary: 'Administration, Logistics, Accounts, Education, and Meteorology branches for graduates (60% aggregate norm).',
  },
];

export interface UpcomingExamItem {
  exam: string;
  notificationWindow: string;
  examWindow: string;
  courseStart: string;
  status: 'Registration Window' | 'Upcoming Notification' | 'Preparation Active';
  pageId: string;
}

export const UPCOMING_EXAMS: UpcomingExamItem[] = [
  {
    exam: 'AFCAT 1 2027',
    notificationWindow: 'Dec 2026 – Jan 2027',
    examWindow: 'Feb 2027',
    courseStart: 'Jan 2028',
    status: 'Registration Window',
    pageId: 'afcat',
  },
  {
    exam: 'NDA & NA I 2027',
    notificationWindow: 'Dec 2026 – Jan 2027',
    examWindow: 'Apr 2027',
    courseStart: 'Jan 2028',
    status: 'Registration Window',
    pageId: 'nda',
  },
  {
    exam: 'CDS I 2027 (IMA / INA / AFA / OTA)',
    notificationWindow: 'Dec 2026 – Jan 2027',
    examWindow: 'Apr 2027',
    courseStart: 'Jan / Apr 2028',
    status: 'Registration Window',
    pageId: 'cds',
  },
  {
    exam: 'AFCAT 2 2027',
    notificationWindow: 'May – Jun 2027',
    examWindow: 'Aug 2027',
    courseStart: 'Jul 2028',
    status: 'Upcoming Notification',
    pageId: 'afcat',
  },
  {
    exam: 'NDA II & CDS II 2027',
    notificationWindow: 'May – Jun 2027',
    examWindow: 'Sep 2027',
    courseStart: 'Jul / Oct 2028',
    status: 'Upcoming Notification',
    pageId: 'ota',
  },
];

export const NOTIFICATIONS_DATA = [
  {
    id: 'notif_afcat_1_27',
    exam: 'AFCAT 1 2027 (Flying & Ground Duty)',
    authority: 'Indian Air Force (afcat.cdac.in)',
    applyWindow: 'December 2026 – early January 2027 (verify portal dates)',
    admitCard: 'February 2027 (10–14 days prior)',
    examDates: 'Mid February 2027 (CBT shifts)',
    checklist: ['10th & 12th marksheets for PCM verification', 'Graduation marksheets / Provisional degree', 'Passport photo, signature & thumb impression'],
    pageId: 'afcat',
  },
  {
    id: 'notif_nda_1_27',
    exam: 'UPSC NDA & NA (I) 2027',
    authority: 'Union Public Service Commission (upsc.gov.in)',
    applyWindow: 'December 2026 – January 2027 (OTR mandatory)',
    admitCard: 'March / April 2027',
    examDates: 'April 2027 (Sunday, two sessions)',
    checklist: ['UPSC One Time Registration (OTR) profile', 'Photo ID (Aadhaar / Passport / School ID)', 'Class 12 appearing/pass certificate details'],
    pageId: 'nda',
  },
  {
    id: 'notif_cds_1_27',
    exam: 'UPSC CDS (I) 2027 — IMA, INA, AFA, OTA',
    authority: 'Union Public Service Commission (upsc.gov.in)',
    applyWindow: 'December 2026 – January 2027 (OTR mandatory)',
    admitCard: 'March / April 2027',
    examDates: 'April 2027 (Sunday, 2 or 3 papers by preference)',
    checklist: ['Order of academy preference (IMA / INA / AFA / OTA)', 'Final-year university bonafide readiness', 'Verify DOB bracket before submitting'],
    pageId: 'cds',
  },
  {
    id: 'notif_cycle_2_27',
    exam: 'Cycle II 2027 Forecast (AFCAT 2 · NDA II · CDS II)',
    authority: 'UPSC & Indian Air Force',
    applyWindow: 'May – June 2027 (Estimated UPSC calendar)',
    admitCard: 'August 2027',
    examDates: 'August 2027 (AFCAT 2) · September 2027 (NDA II & CDS II)',
    checklist: ['Ideal cycle for students graduating in May–June 2028', 'Begin full-length mock testing by May 2027'],
    pageId: 'age-eligibility',
  },
];

export interface CurrentAffairsBrief {
  id: string;
  category: 'Platforms & DRDO' | 'Joint Exercises' | 'Strategic Geopolitics' | 'Awards & Appointments';
  title: string;
  relevance: string;
  keyFacts: string[];
  ssbAngle: string;
}

export const CURRENT_AFFAIRS_DATA: CurrentAffairsBrief[] = [
  {
    id: 'ca_1',
    category: 'Platforms & DRDO',
    title: 'LCA Tejas Mk1A & Indigenous Fighter Ecosystem',
    relevance: 'High yield for AFCAT Aviation GK & SSB Lecturette',
    keyFacts: [
      'AESA radar (EL/M-2052 / Uttam roadmap), BVR Astra missile integration, and mid-air refuelling capability.',
      'Supports progressive replacement of legacy MiG-21 squadrons and strengthens Atmanirbhar Bharat in aerospace.',
    ],
    ssbAngle: 'In Group Discussions on defence indigenisation, highlight engine R&D timelines alongside avionics self-reliance.',
  },
  {
    id: 'ca_2',
    category: 'Joint Exercises',
    title: 'Key Tri-Service & Bilateral Defence Exercises',
    relevance: 'Frequently asked as direct 1-mark MCQs in CDS, OTA & AFCAT',
    keyFacts: [
      'Exercise Malabar (Naval): India, USA, Japan, Australia (Quad maritime interoperability).',
      'Exercise Tarang Shakti (IAF): Multilateral air combat exercise hosted by Indian Air Force.',
      'Yudh Abhyas & Vajra Prahar (Army): India–USA bilateral infantry & special forces drills.',
      'Varuna (Navy), Shakti (Army), Garuda (Air Force): India–France tri-service series.',
    ],
    ssbAngle: 'Connect joint exercises to interoperability, HADR readiness, and Indo-Pacific sea-lane stability.',
  },
  {
    id: 'ca_3',
    category: 'Platforms & DRDO',
    title: 'Project 75(I), Arihant-Class & Blue-Water Naval Modernization',
    relevance: 'Critical for CDS INA, NDA Naval Wing & Navy SSB Interviews',
    keyFacts: [
      'INS Vikrant (IAC-1) operates alongside INS Vikramaditya to project dual-carrier capability.',
      'Indigenous destroyers (Visakhapatnam-class) and frigates (Nilgiri-class) carry BrahMos & Barak-8 air defence.',
    ],
    ssbAngle: 'Know the difference between aircraft carrier battle groups, diesel-electric AIP submarines, and SSBN nuclear deterrence.',
  },
  {
    id: 'ca_4',
    category: 'Strategic Geopolitics',
    title: 'Theaterisation & Joint Tri-Service Integration',
    relevance: 'Core topic for SSB Interview & GD',
    keyFacts: [
      'Department of Military Affairs (DMA) led by CDS coordinates joint logistics, training, and integrated theatre commands.',
      'Focuses on eliminating duplicated supply chains across Army, Navy, and Air Force.',
    ],
    ssbAngle: 'Present balanced perspectives: faster joint response in multi-domain conflict vs preserving service-specific doctrine.',
  },
];

export interface AcademyGuide {
  id: string;
  code: string;
  name: string;
  location: string;
  entryRoutes: string;
  duration: string;
  degreeAwarded: string;
  trainingStructure: string[];
  stipendAndRank: string;
}

export const ACADEMIES_DATA: AcademyGuide[] = [
  {
    id: 'nda_acad',
    code: 'NDA',
    name: 'National Defence Academy',
    location: 'Khadakwasla, Pune (Maharashtra)',
    entryRoutes: 'UPSC NDA I & II (after 10+2)',
    duration: '3 Years at NDA (6 Terms) + 1 Year at IMA / INA / AFA',
    degreeAwarded: 'B.A. / B.Sc / B.Sc (Computer Science) / B.Tech (Navy) from JNU',
    trainingStructure: [
      'Joint tri-service academic curriculum, physical conditioning, drill, swimming, equitation, and field camps (Josh, Greenhorn).',
      'Squadron system across 5 battalions fostering lifelong camaraderie across Army, Navy, and Air Force cadets.',
    ],
    stipendAndRank: 'Rs. 56,100/month stipend during final-year pre-commission training; commissioned as Lieutenant / Sub-Lt / Flying Officer.',
  },
  {
    id: 'ima_acad',
    code: 'IMA',
    name: 'Indian Military Academy',
    location: 'Dehradun (Uttarakhand)',
    entryRoutes: 'CDS (IMA), NDA Army Cadets, TGC, UES, ACC',
    duration: '18 Months (Direct Entry CDS) · 12 Months (Ex-NDA)',
    degreeAwarded: 'Post-Graduate Diploma in Military & Defence Management',
    trainingStructure: [
      'Tactical infantry doctrine, weapon handling, jungle & mountain warfare camps, cross-country marches, and leadership command exercises.',
      'Passing Out Parade at Chetwode Hall before commissioning into combat arms (Infantry, Armoured, Artillery) or supporting services.',
    ],
    stipendAndRank: 'Rs. 56,100/month training stipend; commissioned as Lieutenant (Level 10 Pay Matrix) in Permanent Commission.',
  },
  {
    id: 'ota_acad',
    code: 'OTA',
    name: 'Officers Training Academy',
    location: 'St. Thomas Mount, Chennai (Tamil Nadu)',
    entryRoutes: 'CDS (OTA Men & Women), SSC Tech, NCC Special Entry, JAG',
    duration: '49 Weeks (2 Terms)',
    degreeAwarded: 'PG Diploma in Defence Management & Strategic Studies (Madras Univ)',
    trainingStructure: [
      'Accelerated 49-week officer transformation compressing drill, PT, tactical camps, and command responsibility.',
      'Men and Women Officer Cadets train together to identical physical and tactical standards.',
    ],
    stipendAndRank: 'Rs. 56,100/month training stipend; commissioned as Lieutenant (Short Service Commission: 10 + 4 yrs).',
  },
  {
    id: 'ina_acad',
    code: 'INA',
    name: 'Indian Naval Academy',
    location: 'Ezhimala, Kannur (Kerala)',
    entryRoutes: 'CDS (INA), 10+2 B.Tech Cadet Entry, INET / Naval Tech',
    duration: '18 Months (CDS) · 4 Years (10+2 Cadet Entry)',
    degreeAwarded: 'B.Tech (for 4-year cadets) / Naval Professional Certification',
    trainingStructure: [
      'Seamanship, marine navigation, yachting, shipboard damage control, and oceanography along the Arabian Sea coast.',
      'Sea training phase onboard First Training Squadron ships prior to Sub-Lieutenant commissioning.',
    ],
    stipendAndRank: 'Rs. 56,100/month stipend; commissioned as Sub-Lieutenant in Indian Navy.',
  },
  {
    id: 'afa_acad',
    code: 'AFA',
    name: 'Air Force Academy',
    location: 'Dundigal, Hyderabad (Telangana)',
    entryRoutes: 'AFCAT, CDS (AFA), NDA Air Force Cadets, NCC Special Entry',
    duration: '74 Weeks (Flying) · 52 Weeks (Ground Duty Non-Tech)',
    degreeAwarded: 'Aviation & Military Aerospace Qualification',
    trainingStructure: [
      'Stage I Basic Flying Training on Pilatus PC-7 MkII followed by Stage II/III fighter, transport, or helicopter streaming.',
      'Ground Duty officers complete joint leadership, logistics, air traffic, and administration modules.',
    ],
    stipendAndRank: 'Rs. 56,100/month stipend; commissioned as Flying Officer (+ Flying Allowance for Aircrew).',
  },
];

export const STUDY_ROADMAP_PHASES = [
  {
    phase: 'Phase 1 · Weeks 1–4',
    title: 'Diagnostic & NCERT Foundation',
    focus: 'Stop guessing syllabus boundaries and lock your core fundamentals.',
    actions: [
      'Run the Age & Eligibility Calculator to identify your exact target cycle and attempt count.',
      'Complete Class 9–10 NCERT Science (Physics, Chemistry, Biology) and Class 11–12 Maths core chapters (for NDA/CDS IMA).',
      'Establish a 45-minute daily English grammar & reading routine alongside 3-km baseline morning runs.',
    ],
  },
  {
    phase: 'Phase 2 · Weeks 5–10',
    title: 'High-Weightage Mastery & Speed Building',
    focus: 'Convert high-yield chapters into reliable exam marks.',
    actions: [
      'Cover Indian Polity (Laxmikanth selective), Modern History (1885–1947), and Indian Geography.',
      'Solve 40 Previous Year Questions daily with strict error-logging in your Daily Study Planner.',
      'Start 2× weekly PPDT & SRT drills so psychological clarity grows alongside written preparation.',
    ],
  },
  {
    phase: 'Phase 3 · Weeks 11–14',
    title: 'Full-Length Mock Calibration & Negative Marking Control',
    focus: 'Eliminate guesswork and build 2-hour exam stamina.',
    actions: [
      'Take 2 timed Online Mock Tests per week and audit accuracy vs attempt ratio.',
      'Maintain an error notebook for recurring Physics formulas, grammar exceptions, and arithmetic traps.',
      'Verify Eyesight, Knock Knees, Flat Feet, and Height-Weight benchmarks early.',
    ],
  },
  {
    phase: 'Phase 4 · Weeks 15–16',
    title: 'Final Revision & SSB Readiness Transition',
    focus: 'Consolidate high-retention notes and shift seamlessly into Stage I/II prep.',
    actions: [
      'Revise last 6 months of Defence Current Affairs (exercises, indigenous platforms, appointments).',
      'Run timed WAT (15s/word) and PPDT drills under realistic pressure.',
      'Maintain consistent sleep, hydration, and 5-km endurance pace before exam day.',
    ],
  },
];

export const DEFAULT_PLANNER_TASKS = [
  { id: 'task_1', title: 'Solve 25 Trigonometry & Algebra PYQs (timed 30 min)', category: 'Written' as const, done: false },
  { id: 'task_2', title: 'Read 1 Defence Current Affairs briefing + 20 English Idioms', category: 'GK & English' as const, done: false },
  { id: 'task_3', title: 'Complete 1 PPDT Story + 10 SRT responses', category: 'SSB' as const, done: false },
  { id: 'task_4', title: '3.2 km morning endurance run + 3x15 push-ups', category: 'Fitness' as const, done: false },
];
