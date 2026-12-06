export type SiteCategory =
  | 'Command HQ'
  | 'Discovery & Eligibility'
  | 'Written Examinations'
  | 'Study & Assessment'
  | 'SSB Interview Centre'
  | 'Medical & Physical'
  | 'Updates & Academies'
  | 'Aspirant Portal';

export interface SitePageMeta {
  id: string;
  href: string;
  title: string;
  shortTitle: string;
  category: SiteCategory;
  description: string;
  problemSolved?: string;
}

export const CATEGORIES_ORDER: SiteCategory[] = [
  'Command HQ',
  'Discovery & Eligibility',
  'Written Examinations',
  'Study & Assessment',
  'SSB Interview Centre',
  'Medical & Physical',
  'Updates & Academies',
  'Aspirant Portal',
];

export const SITE_PAGES: SitePageMeta[] = [
  // 1. Command HQ
  {
    id: 'home',
    href: '/index.html',
    title: 'BRAVO FORGE — Command HQ',
    shortTitle: 'Home',
    category: 'Command HQ',
    description:
      'One Platform. One Mission. Every Defence Aspirant\'s Journey across NDA, CDS, AFCAT, OTA, SSB, Medical and Physical readiness.',
  },

  // 2. Discovery & Eligibility
  {
    id: 'career-finder',
    href: '/career-finder.html',
    title: 'Defence Career Finder',
    shortTitle: 'Career Finder',
    category: 'Discovery & Eligibility',
    description:
      'Match your academic stream, preferred branch, and commission type to exact Indian Armed Forces officer entries.',
    problemSolved: 'Confusion over which Army, Navy, or Air Force entry matches your background',
  },
  {
    id: 'age-eligibility',
    href: '/age-eligibility.html',
    title: 'Age & Eligibility Calculator',
    shortTitle: 'Age Calculator',
    category: 'Discovery & Eligibility',
    description:
      'Chronological eligibility engine computing every upcoming NDA, CDS, and AFCAT attempt through 2032 from your DOB and graduation year.',
    problemSolved: 'Miscalculating UPSC/IAF date-of-birth cutoffs and wasting final attempts',
  },
  {
    id: 'eligibility-checker',
    href: '/eligibility-checker.html',
    title: 'Degree & Subject Eligibility Checker',
    shortTitle: 'Eligibility Rules',
    category: 'Discovery & Eligibility',
    description:
      'Verify exact degree, 10+2 Physics & Maths, marital status, and branch qualification rules before applying.',
    problemSolved: 'Uncertainty around B.Tech, B.Sc, final-year appearing, and 10+2 PCM rules',
  },

  // 3. Written Examinations
  {
    id: 'nda',
    href: '/nda.html',
    title: 'NDA & NA Examination Guide',
    shortTitle: 'NDA',
    category: 'Written Examinations',
    description:
      'Complete UPSC NDA I & II briefing covering Maths & GAT exam pattern, syllabus weightage, cutoffs, and Khadakwasla training.',
    problemSolved: 'Lack of structured clarity on NDA paper weightage and GAT scoring strategy',
  },
  {
    id: 'cds',
    href: '/cds.html',
    title: 'CDS (IMA / INA / AFA / OTA) Guide',
    shortTitle: 'CDS',
    category: 'Written Examinations',
    description:
      'Combined Defence Services examination guide for Permanent and Short Service Commission entries across IMA, INA, AFA, and OTA.',
    problemSolved: 'Navigating different paper requirements and cutoffs across IMA, INA, AFA, and OTA',
  },
  {
    id: 'afcat',
    href: '/afcat.html',
    title: 'AFCAT Officer Entry Guide',
    shortTitle: 'AFCAT',
    category: 'Written Examinations',
    description:
      'Indian Air Force Common Admission Test blueprint for Flying, Ground Duty (Technical), and Ground Duty (Non-Technical) branches.',
    problemSolved: 'Understanding AFCAT sectional timing, EKT rules, and Flying vs Ground Duty norms',
  },
  {
    id: 'ota',
    href: '/ota.html',
    title: 'OTA Short Service Commission Guide',
    shortTitle: 'OTA',
    category: 'Written Examinations',
    description:
      'Dedicated Officer Training Academy Chennai preparation track via CDS (English + GK only, no Mathematics paper).',
    problemSolved: 'Non-maths graduates overlooking the direct OTA 2-paper officer pathway',
  },

  // 4. Study & Assessment
  {
    id: 'syllabus',
    href: '/syllabus.html',
    title: 'Complete Exam Syllabus Tracker',
    shortTitle: 'Syllabus',
    category: 'Study & Assessment',
    description:
      'Master topic-by-topic syllabus across NDA, CDS, AFCAT, and OTA with High, Medium, and Foundational priority tiers.',
    problemSolved: 'Studying low-yield topics blindly without chapter priority or completion tracking',
  },
  {
    id: 'roadmap',
    href: '/roadmap.html',
    title: 'Beginner Study Roadmap',
    shortTitle: 'Study Roadmap',
    category: 'Study & Assessment',
    description:
      'Phase-wise 16-week officer preparation roadmap taking aspirants from foundation concepts to mock revision and SSB readiness.',
    problemSolved: 'Overwhelm when starting preparation from scratch alongside college or school',
  },
  {
    id: 'planner',
    href: '/planner.html',
    title: 'Daily Study Planner',
    shortTitle: 'Daily Planner',
    category: 'Study & Assessment',
    description:
      'Personal mission schedule to plan daily written study blocks, physical training, and SSB drills synced to your account.',
    problemSolved: 'Poor daily time management between Mathematics, GK, current affairs, and fitness',
  },
  {
    id: 'pyq',
    href: '/pyq.html',
    title: 'Previous Year Questions Bank',
    shortTitle: 'PYQ Bank',
    category: 'Study & Assessment',
    description:
      'Filter UPSC and AFCAT previous year questions by exam, year, and subject with instant answer verification and detailed explanations.',
    problemSolved: 'Scattered PYQ PDFs without immediate explanations or subject filtering',
  },
  {
    id: 'mock-tests',
    href: '/mock-tests.html',
    title: 'Online Timed Mock Tests',
    shortTitle: 'Mock Tests',
    category: 'Study & Assessment',
    description:
      'Exam-realistic timed test engine with negative marking, question palette navigation, and subject-wise score breakdown.',
    problemSolved: 'Losing marks to negative marking and poor time allocation in real exams',
  },

  // 5. SSB Interview Centre
  {
    id: 'ssb',
    href: '/ssb.html',
    title: 'SSB 5-Day Preparation Centre',
    shortTitle: 'SSB Centre',
    category: 'SSB Interview Centre',
    description:
      'Complete breakdown of Stage I Screening, Stage II Psychology, GTO Outdoor Tasks, Personal Interview, Conference, and the 15 OLQs.',
    problemSolved: 'Fear of the unknown 5-day Services Selection Board testing process',
  },
  {
    id: 'ppdt',
    href: '/ppdt.html',
    title: 'PPDT Practice Studio',
    shortTitle: 'PPDT Practice',
    category: 'SSB Interview Centre',
    description:
      'Timed 30-second picture perception and 4-minute story writing drills with optional AI OLQ feedback.',
    problemSolved: 'Getting screened out on Day 1 due to weak story structure and perception',
  },
  {
    id: 'tat',
    href: '/tat.html',
    title: 'TAT Thematic Apperception Lab',
    shortTitle: 'TAT Practice',
    category: 'SSB Interview Centre',
    description:
      'Write grounded, action-oriented TAT stories around practical scenarios and review Officer Like Qualities.',
    problemSolved: 'Writing preachy or unrealistic hero stories in the Psychological TAT battery',
  },
  {
    id: 'wat',
    href: '/wat.html',
    title: 'WAT Word Association Timed Drill',
    shortTitle: 'WAT Practice',
    category: 'SSB Interview Centre',
    description:
      '15-second timed word flash simulator to sharpen natural, first-thought observational sentences.',
    problemSolved: 'Freezing during the 15-second WAT word cycle or repeating rote idioms',
  },
  {
    id: 'srt',
    href: '/srt.html',
    title: 'SRT Situation Reaction Test',
    shortTitle: 'SRT Practice',
    category: 'SSB Interview Centre',
    description:
      'Practice rapid, practical decision-making for real-life dilemmas tested in the SSB SRT booklet.',
    problemSolved: 'Leaving SRT situations incomplete or giving impractical, cinematic reactions',
  },

  // 6. Medical & Physical
  {
    id: 'medical',
    href: '/medical.html',
    title: 'Medical Guidance Centre',
    shortTitle: 'Medical Hub',
    category: 'Medical & Physical',
    description:
      'Pre-exam self-screening standards for Special Medical Board (SMB) & Appeal Medical Board (AMB) across Army, Navy, and Air Force.',
    problemSolved: 'Discovering preventable medical disqualifications only after clearing SSB',
  },
  {
    id: 'knock-knees',
    href: '/knock-knees.html',
    title: 'Knock Knees Assessment & Drills',
    shortTitle: 'Knock Knees',
    category: 'Medical & Physical',
    description:
      'Understand the 5 cm inter-malleolar medical board rule, home alignment checks, and corrective strengthening exercises.',
    problemSolved: 'Anxiety and misinformation around Genu Valgum (Knock Knees) TR rejections',
  },
  {
    id: 'flat-feet',
    href: '/flat-feet.html',
    title: 'Flat Feet Assessment & Recovery',
    shortTitle: 'Flat Feet',
    category: 'Medical & Physical',
    description:
      'Distinguish flexible vs rigid pes planus using the wet-footprint check and build medial arch strength safely.',
    problemSolved: 'Misdiagnosing normal flexible arches as permanent medical rejection',
  },
  {
    id: 'eyesight',
    href: '/eyesight.html',
    title: 'Visual & Eyesight Standards',
    shortTitle: 'Eyesight Standards',
    category: 'Medical & Physical',
    description:
      'Branch-wise visual acuity, myopia/hypermetropia diopter limits, CP colour vision grades, and LASIK eligibility rules.',
    problemSolved: 'Confusion over spectacle limits, CP-II/III colour perception, and LASIK age rules',
  },
  {
    id: 'fitness',
    href: '/fitness.html',
    title: 'Fitness Plans & Height-Weight Standards',
    shortTitle: 'Fitness & Weight',
    category: 'Medical & Physical',
    description:
      'Progressive running, push-up, and core conditioning programs paired with official Army Male & Female height-weight tables.',
    problemSolved: 'Overweight/underweight Temporary Rejection and failing academy PT benchmarks',
  },

  // 7. Updates & Academies
  {
    id: 'notifications',
    href: '/notifications.html',
    title: 'Exam Notifications & Deadlines',
    shortTitle: 'Notifications',
    category: 'Updates & Academies',
    description:
      'Consolidated UPSC NDA, CDS, and IAF AFCAT application windows, admit card schedules, and exam timelines.',
    problemSolved: 'Missing tight 3-week UPSC/AFCAT form submission deadlines',
  },
  {
    id: 'current-affairs',
    href: '/current-affairs.html',
    title: 'Defence Current Affairs Briefings',
    shortTitle: 'Current Affairs',
    category: 'Updates & Academies',
    description:
      'Curated defence acquisitions, joint exercises, geopolitics, and indigenous technology updates for CDS, AFCAT, and SSB.',
    problemSolved: 'Sifting through generic news noise instead of defence-relevant GK & SSB lecturettes',
  },
  {
    id: 'academies',
    href: '/academies.html',
    title: 'Academy & Training Guides',
    shortTitle: 'Academies',
    category: 'Updates & Academies',
    description:
      'Inside NDA Khadakwasla, IMA Dehradun, OTA Chennai, INA Ezhimala, and AFA Dundigal — training terms, stipend, and commissioning.',
    problemSolved: 'Lack of clear insight into life, training rigour, and commissioning after selection',
  },

  // 8. Aspirant Portal
  {
    id: 'dashboard',
    href: '/dashboard.html',
    title: 'Aspirant Command Dashboard',
    shortTitle: 'Dashboard',
    category: 'Aspirant Portal',
    description:
      'Track study streak, syllabus coverage, PYQ accuracy, mock scores, and quick-launch your active preparation modules.',
    problemSolved: 'Zero visibility into preparation consistency across written, SSB, and fitness',
  },
  {
    id: 'profile',
    href: '/profile.html',
    title: 'Aspirant Private Dossier',
    shortTitle: 'Profile',
    category: 'Aspirant Portal',
    description:
      'Manage your personal aspirant dossier, target commission, and eligibility parameters synced securely to your account.',
    problemSolved: 'Re-entering DOB and education parameters repeatedly across preparation tools',
  },
  {
    id: 'auth',
    href: '/login.html',
    title: 'Sign In / Aspirant Onboarding',
    shortTitle: 'Sign In',
    category: 'Aspirant Portal',
    description:
      'Sign in with Google to synchronize your study planner, mock history, and personal dossier across devices.',
  },
];

export const PROBLEM_MODULES = SITE_PAGES.filter((p) => Boolean(p.problemSolved));

export function getPageById(id: string): SitePageMeta {
  return SITE_PAGES.find((p) => p.id === id) ?? SITE_PAGES[0];
}

export function resolvePageIdFromPath(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '') || '/index.html';
  if (clean === '/' || clean === '/index.html') return 'home';
  const match = SITE_PAGES.find((p) => p.href === clean || p.href.replace('.html', '') === clean);
  return match ? match.id : 'home';
}
