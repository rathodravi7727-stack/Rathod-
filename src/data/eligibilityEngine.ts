export type Gender = 'male' | 'female';
export type MaritalStatus = 'unmarried' | 'married';

export type EducationLevel =
  | 'class10'
  | 'class11'
  | 'class12'
  | 'bsc_y1'
  | 'bsc_y2'
  | 'bsc_y3'
  | 'bsc_done'
  | 'btech_y1'
  | 'btech_y2'
  | 'btech_y3'
  | 'btech_y4'
  | 'btech_done'
  | 'other_grad_pursuing'
  | 'other_grad_done';

export interface EligibilityInput {
  dob: string; // YYYY-MM-DD
  gender: Gender;
  maritalStatus: MaritalStatus;
  education: EducationLevel;
  expectedGradYear: number; // 2025 - 2033
  hasPhysicsMaths102: boolean;
  hasDgcaCpl: boolean;
}

export type ExamFamily = 'NDA' | 'CDS' | 'AFCAT';

export interface ChronologicalAttempt {
  id: string;
  examFamily: ExamFamily;
  entryKey: string;
  label: string;
  examYear: number;
  cycleNumber: 1 | 2;
  examMonth: string;
  courseWindow: string;
  dobMin: string;
  dobMax: string;
  note: string;
  isEstimate: boolean;
}

export interface EntryEvaluation {
  entryKey: string;
  examFamily: ExamFamily;
  title: string;
  academy: string;
  eligible: boolean;
  eligibleAttemptsCount: number;
  nextAttemptLabel: string | null;
  ruleBreakdown: string[];
  exclusionReasons: string[];
}

export interface EligibilityResult {
  isValidDob: boolean;
  dobError: string | null;
  ageYearsOnRef: number | null;
  chronologicalAttempts: ChronologicalAttempt[];
  entryEvaluations: EntryEvaluation[];
}

export const EDUCATION_OPTIONS: {
  value: EducationLevel;
  label: string;
  suggestedGradYear: number;
  isTechDegree: boolean;
  class12Year: number;
}[] = [
  { value: 'class10', label: 'Class 10 (Completed / Appearing)', suggestedGradYear: 2031, isTechDegree: false, class12Year: 2029 },
  { value: 'class11', label: 'Class 11', suggestedGradYear: 2030, isTechDegree: false, class12Year: 2028 },
  { value: 'class12', label: 'Class 12 / 10+2 Completed', suggestedGradYear: 2029, isTechDegree: false, class12Year: 2027 },
  { value: 'bsc_y1', label: 'B.Sc / B.A / B.Com — Year 1', suggestedGradYear: 2029, isTechDegree: false, class12Year: 2026 },
  { value: 'bsc_y2', label: 'B.Sc / B.A / B.Com — Year 2', suggestedGradYear: 2028, isTechDegree: false, class12Year: 2025 },
  { value: 'bsc_y3', label: 'B.Sc / B.A / B.Com — Year 3 (Final)', suggestedGradYear: 2027, isTechDegree: false, class12Year: 2024 },
  { value: 'bsc_done', label: 'B.Sc / B.A / B.Com — Completed', suggestedGradYear: 2026, isTechDegree: false, class12Year: 2023 },
  { value: 'btech_y1', label: 'B.Tech / B.E. — Year 1', suggestedGradYear: 2030, isTechDegree: true, class12Year: 2026 },
  { value: 'btech_y2', label: 'B.Tech / B.E. — Year 2', suggestedGradYear: 2029, isTechDegree: true, class12Year: 2025 },
  { value: 'btech_y3', label: 'B.Tech / B.E. — Year 3', suggestedGradYear: 2028, isTechDegree: true, class12Year: 2024 },
  { value: 'btech_y4', label: 'B.Tech / B.E. — Year 4 (Final)', suggestedGradYear: 2027, isTechDegree: true, class12Year: 2023 },
  { value: 'btech_done', label: 'B.Tech / B.E. — Completed', suggestedGradYear: 2026, isTechDegree: true, class12Year: 2022 },
  { value: 'other_grad_pursuing', label: 'Other Graduation — Pursuing', suggestedGradYear: 2028, isTechDegree: false, class12Year: 2025 },
  { value: 'other_grad_done', label: 'Other Graduation — Completed', suggestedGradYear: 2026, isTechDegree: false, class12Year: 2023 },
];

export const DEFAULT_ELIGIBILITY_INPUT: EligibilityInput = {
  dob: '2005-06-15',
  gender: 'male',
  maritalStatus: 'unmarried',
  education: 'btech_y3',
  expectedGradYear: 2028,
  hasPhysicsMaths102: true,
  hasDgcaCpl: false,
};

export function getSuggestedGradYear(education: EducationLevel): number {
  return EDUCATION_OPTIONS.find((opt) => opt.value === education)?.suggestedGradYear ?? 2028;
}

function isTechEducation(education: EducationLevel): boolean {
  return EDUCATION_OPTIONS.find((opt) => opt.value === education)?.isTechDegree ?? false;
}

function getEstimatedClass12Year(education: EducationLevel, expectedGradYear: number): number {
  if (education === 'class10') return expectedGradYear - 3;
  if (education === 'class11') return expectedGradYear - 3;
  if (education === 'class12') return Math.min(2027, expectedGradYear - 2);
  return 2025;
}

export function parseStrictDob(dobStr: string): Date | null {
  const trimmed = dobStr.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return null;
  const [yStr, mStr, dStr] = trimmed.split('-');
  const y = Number(yStr);
  const m = Number(mStr);
  const d = Number(dStr);
  if (y < 1985 || y > 2016 || m < 1 || m > 12 || d < 1 || d > 31) return null;
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) {
    return null;
  }
  return dt;
}

function dobWithin(dobStr: string, minStr: string, maxStr: string): boolean {
  return dobStr >= minStr && dobStr <= maxStr;
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function makeDateStr(year: number, month: number, day: number): string {
  return `${year}-${pad2(month)}-${pad2(day)}`;
}

interface EntrySpec {
  entryKey: string;
  examFamily: ExamFamily;
  title: string;
  academy: string;
  buildLabel: (year: number, cycle: 1 | 2) => string;
  examMonth: (cycle: 1 | 2) => string;
  courseWindow: (year: number, cycle: 1 | 2) => string;
  dobBounds: (year: number, cycle: 1 | 2, hasCpl: boolean) => { min: string; max: string };
  checkStaticRules: (input: EligibilityInput) => { ok: boolean; reasons: string[]; rules: string[] };
  checkTimingForCycle: (input: EligibilityInput, year: number, cycle: 1 | 2) => boolean;
}

const ENTRY_SPECS: EntrySpec[] = [
  {
    entryKey: 'NDA_ARMY',
    examFamily: 'NDA',
    title: 'NDA — Army Wing',
    academy: 'National Defence Academy, Khadakwasla',
    buildLabel: (y, c) => `NDA ${c === 1 ? 'I' : 'II'} ${y} — Army Wing`,
    examMonth: (c) => (c === 1 ? 'April' : 'September'),
    courseWindow: (y, c) => (c === 1 ? `Jan ${y + 1}` : `Jul ${y + 1}`),
    dobBounds: (y, c) =>
      c === 1
        ? { min: makeDateStr(y - 19, 7, 2), max: makeDateStr(y - 16, 7, 1) }
        : { min: makeDateStr(y - 18, 1, 2), max: makeDateStr(y - 15, 1, 1) },
    checkStaticRules: (input) => {
      const reasons: string[] = [];
      const rules = [
        'Age: 16.5 to 19.5 years at course commencement',
        'Marital Status: Unmarried Male or Female candidates',
        'Education: 10+2 pass or appearing (any stream for Army Wing)',
      ];
      if (input.maritalStatus !== 'unmarried') {
        reasons.push('NDA strictly requires unmarried status.');
      }
      return { ok: reasons.length === 0, reasons, rules };
    },
    checkTimingForCycle: (input, year, cycle) => {
      const class12Yr = getEstimatedClass12Year(input.education, input.expectedGradYear);
      // Appearing in Class 12 during academic year ending May/June `class12Yr`:
      // Eligible for NDA II of (class12Yr - 1) or NDA I/II of class12Yr onwards
      if (cycle === 1) return year >= class12Yr;
      return year >= class12Yr - 1;
    },
  },
  {
    entryKey: 'NDA_AF_NAVY',
    examFamily: 'NDA',
    title: 'NDA — Air Force & Naval Wings',
    academy: 'NDA Khadakwasla / INA Ezhimala / AFA',
    buildLabel: (y, c) => `NDA ${c === 1 ? 'I' : 'II'} ${y} — Air Force & Navy`,
    examMonth: (c) => (c === 1 ? 'April' : 'September'),
    courseWindow: (y, c) => (c === 1 ? `Jan ${y + 1}` : `Jul ${y + 1}`),
    dobBounds: (y, c) =>
      c === 1
        ? { min: makeDateStr(y - 19, 7, 2), max: makeDateStr(y - 16, 7, 1) }
        : { min: makeDateStr(y - 18, 1, 2), max: makeDateStr(y - 15, 1, 1) },
    checkStaticRules: (input) => {
      const reasons: string[] = [];
      const rules = [
        'Age: 16.5 to 19.5 years at course commencement',
        'Marital Status: Unmarried Male or Female candidates',
        'Education: 10+2 with Physics, Chemistry & Mathematics (PCM)',
      ];
      if (input.maritalStatus !== 'unmarried') {
        reasons.push('NDA strictly requires unmarried status.');
      }
      if (!input.hasPhysicsMaths102) {
        reasons.push('Requires 10+2 with Physics & Mathematics for Air Force and Naval wings.');
      }
      return { ok: reasons.length === 0, reasons, rules };
    },
    checkTimingForCycle: (input, year, cycle) => {
      const class12Yr = getEstimatedClass12Year(input.education, input.expectedGradYear);
      if (cycle === 1) return year >= class12Yr;
      return year >= class12Yr - 1;
    },
  },
  {
    entryKey: 'CDS_IMA',
    examFamily: 'CDS',
    title: 'CDS — Indian Military Academy (IMA)',
    academy: 'IMA Dehradun (Permanent Commission)',
    buildLabel: (y, c) => `CDS ${c} ${y} (IMA)`,
    examMonth: (c) => (c === 1 ? 'April' : 'September'),
    courseWindow: (y, c) => (c === 1 ? `Jan ${y + 1}` : `Jul ${y + 1}`),
    dobBounds: (y, c) =>
      c === 1
        ? { min: makeDateStr(y - 23, 1, 2), max: makeDateStr(y - 18, 1, 1) }
        : { min: makeDateStr(y - 23, 7, 2), max: makeDateStr(y - 18, 7, 1) },
    checkStaticRules: (input) => {
      const reasons: string[] = [];
      const rules = [
        'Age: 19 to 24 years at course commencement',
        'Gender & Status: Unmarried Male candidates only',
        'Education: Degree of a recognised University (or final-year appearing)',
      ];
      if (input.gender !== 'male') {
        reasons.push('IMA permanent commission via CDS is open to Male candidates only (Women enter Army via OTA).');
      }
      if (input.maritalStatus !== 'unmarried') {
        reasons.push('CDS (IMA) requires unmarried status.');
      }
      return { ok: reasons.length === 0, reasons, rules };
    },
    checkTimingForCycle: (input, year, cycle) => {
      // CDS 1 YYYY -> course Jan YYYY+1 -> must graduate by YYYY
      // CDS 2 YYYY -> course Jul YYYY+1 -> must graduate by YYYY+1 (final-year students graduating May/Jun YYYY+1 eligible)
      return cycle === 1 ? input.expectedGradYear <= year : input.expectedGradYear <= year + 1;
    },
  },
  {
    entryKey: 'CDS_INA',
    examFamily: 'CDS',
    title: 'CDS — Indian Naval Academy (INA)',
    academy: 'INA Ezhimala (Permanent Commission)',
    buildLabel: (y, c) => `CDS ${c} ${y} (INA)`,
    examMonth: (c) => (c === 1 ? 'April' : 'September'),
    courseWindow: (y, c) => (c === 1 ? `Jan ${y + 1}` : `Jul ${y + 1}`),
    dobBounds: (y, c) =>
      c === 1
        ? { min: makeDateStr(y - 23, 1, 2), max: makeDateStr(y - 18, 1, 1) }
        : { min: makeDateStr(y - 23, 7, 2), max: makeDateStr(y - 18, 7, 1) },
    checkStaticRules: (input) => {
      const reasons: string[] = [];
      const rules = [
        'Age: 19 to 24 years at course commencement',
        'Gender & Status: Unmarried Male candidates only',
        'Education: Degree in Engineering (B.E. / B.Tech)',
      ];
      if (input.gender !== 'male') {
        reasons.push('CDS (INA) is open to Male candidates only.');
      }
      if (input.maritalStatus !== 'unmarried') {
        reasons.push('CDS (INA) requires unmarried status.');
      }
      if (!isTechEducation(input.education)) {
        reasons.push('CDS (INA) requires a B.E. / B.Tech engineering degree.');
      }
      return { ok: reasons.length === 0, reasons, rules };
    },
    checkTimingForCycle: (input, year, cycle) =>
      cycle === 1 ? input.expectedGradYear <= year : input.expectedGradYear <= year + 1,
  },
  {
    entryKey: 'CDS_AFA',
    examFamily: 'CDS',
    title: 'CDS — Air Force Academy (AFA)',
    academy: 'AFA Dundigal (Permanent Commission)',
    buildLabel: (y, c) => `CDS ${c} ${y} (AFA)`,
    examMonth: (c) => (c === 1 ? 'April' : 'September'),
    courseWindow: (y, c) => (c === 1 ? `Jan ${y + 1}` : `Jul ${y + 1}`),
    dobBounds: (y, c, hasCpl) => {
      const maxAgeOffset = hasCpl ? 25 : 23;
      return c === 1
        ? { min: makeDateStr(y - maxAgeOffset, 1, 2), max: makeDateStr(y - 19, 1, 1) }
        : { min: makeDateStr(y - maxAgeOffset, 7, 2), max: makeDateStr(y - 19, 7, 1) };
    },
    checkStaticRules: (input) => {
      const reasons: string[] = [];
      const rules = [
        'Age: 20 to 24 years (up to 26 years with valid DGCA Commercial Pilot Licence)',
        'Gender & Status: Unmarried Male candidates via CDS (Women join AFA via AFCAT/NCC)',
        'Education: Graduation (with 10+2 Physics & Maths) or B.E./B.Tech',
      ];
      if (input.gender !== 'male') {
        reasons.push('CDS (AFA) admits Male candidates; Women officers join AFA Flying via AFCAT.');
      }
      if (input.maritalStatus !== 'unmarried') {
        reasons.push('Candidates below 25 years must be unmarried for AFA.');
      }
      if (!input.hasPhysicsMaths102 && !isTechEducation(input.education)) {
        reasons.push('Requires Physics & Mathematics at 10+2 level or an Engineering degree.');
      }
      return { ok: reasons.length === 0, reasons, rules };
    },
    checkTimingForCycle: (input, year, cycle) =>
      cycle === 1 ? input.expectedGradYear <= year : input.expectedGradYear <= year + 1,
  },
  {
    entryKey: 'CDS_OTA',
    examFamily: 'CDS',
    title: 'CDS — Officers Training Academy (OTA)',
    academy: 'OTA Chennai (Short Service Commission)',
    buildLabel: (y, c) => `CDS ${c} ${y} (OTA)`,
    examMonth: (c) => (c === 1 ? 'April' : 'September'),
    courseWindow: (y, c) => (c === 1 ? `Apr ${y + 1}` : `Oct ${y + 1}`),
    dobBounds: (y, c) =>
      c === 1
        ? { min: makeDateStr(y - 24, 1, 2), max: makeDateStr(y - 18, 1, 1) }
        : { min: makeDateStr(y - 24, 7, 2), max: makeDateStr(y - 18, 7, 1) },
    checkStaticRules: (input) => {
      const reasons: string[] = [];
      const rules = [
        'Age: 19 to 25 years (widest graduate UPSC age bracket)',
        'Gender & Status: Unmarried Male & Female candidates (non-technical SSC)',
        'Education: Any Graduation degree (Maths paper not required in CDS)',
      ];
      if (input.maritalStatus !== 'unmarried') {
        reasons.push('CDS (OTA) requires unmarried status (except specific widow categories).');
      }
      return { ok: reasons.length === 0, reasons, rules };
    },
    checkTimingForCycle: (input, year, cycle) =>
      cycle === 1 ? input.expectedGradYear <= year : input.expectedGradYear <= year + 1,
  },
  {
    entryKey: 'AFCAT_FLYING',
    examFamily: 'AFCAT',
    title: 'AFCAT — Flying Branch',
    academy: 'Air Force Academy, Dundigal',
    buildLabel: (y, c) => `AFCAT ${c} ${y} – Flying`,
    examMonth: (c) => (c === 1 ? 'February' : 'August'),
    courseWindow: (y, c) => (c === 1 ? `Jan ${y + 1}` : `Jul ${y + 1}`),
    dobBounds: (y, c, hasCpl) => {
      const maxAgeOffset = hasCpl ? 25 : 23;
      return c === 1
        ? { min: makeDateStr(y - maxAgeOffset, 1, 2), max: makeDateStr(y - 19, 1, 1) }
        : { min: makeDateStr(y - maxAgeOffset, 7, 2), max: makeDateStr(y - 19, 7, 1) };
    },
    checkStaticRules: (input) => {
      const reasons: string[] = [];
      const rules = [
        'Age: 20 to 24 years (relaxed up to 26 years with valid DGCA CPL)',
        'Gender & Status: Unmarried Male & Female candidates',
        'Education: Graduation + 10+2 Physics & Maths (subject to IAF 50% PCM / 60% grad norms)',
      ];
      if (input.maritalStatus !== 'unmarried') {
        reasons.push('AFCAT Flying Branch strictly requires unmarried status.');
      }
      if (!input.hasPhysicsMaths102) {
        reasons.push('AFCAT Flying Branch requires Physics & Mathematics at 10+2 level.');
      }
      return { ok: reasons.length === 0, reasons, rules };
    },
    checkTimingForCycle: (input, year, cycle) =>
      cycle === 1 ? input.expectedGradYear <= year : input.expectedGradYear <= year + 1,
  },
  {
    entryKey: 'AFCAT_GD_TECH',
    examFamily: 'AFCAT',
    title: 'AFCAT — Ground Duty (Technical)',
    academy: 'Air Force Technical College, Bengaluru',
    buildLabel: (y, c) => `AFCAT ${c} ${y} – GD (Technical)`,
    examMonth: (c) => (c === 1 ? 'February' : 'August'),
    courseWindow: (y, c) => (c === 1 ? `Jan ${y + 1}` : `Jul ${y + 1}`),
    dobBounds: (y, c) =>
      c === 1
        ? { min: makeDateStr(y - 25, 1, 2), max: makeDateStr(y - 19, 1, 1) }
        : { min: makeDateStr(y - 25, 7, 2), max: makeDateStr(y - 19, 7, 1) },
    checkStaticRules: (input) => {
      const reasons: string[] = [];
      const rules = [
        'Age: 20 to 26 years at course commencement (unmarried below 25)',
        'Gender: Open to Male & Female candidates',
        'Education: 4-year B.E./B.Tech degree + 10+2 Physics & Maths (60% aggregate norm applies)',
      ];
      if (!isTechEducation(input.education)) {
        reasons.push('Requires a 4-year B.E./B.Tech (or eligible technical) degree.');
      }
      if (!input.hasPhysicsMaths102) {
        reasons.push('Requires Physics & Mathematics at 10+2 level.');
      }
      return { ok: reasons.length === 0, reasons, rules };
    },
    checkTimingForCycle: (input, year, cycle) =>
      cycle === 1 ? input.expectedGradYear <= year : input.expectedGradYear <= year + 1,
  },
  {
    entryKey: 'AFCAT_GD_NONTECH',
    examFamily: 'AFCAT',
    title: 'AFCAT — Ground Duty (Non-Technical)',
    academy: 'Air Force Academy, Dundigal',
    buildLabel: (y, c) => `AFCAT ${c} ${y} – GD (Non-Tech)`,
    examMonth: (c) => (c === 1 ? 'February' : 'August'),
    courseWindow: (y, c) => (c === 1 ? `Jan ${y + 1}` : `Jul ${y + 1}`),
    dobBounds: (y, c) =>
      c === 1
        ? { min: makeDateStr(y - 25, 1, 2), max: makeDateStr(y - 19, 1, 1) }
        : { min: makeDateStr(y - 25, 7, 2), max: makeDateStr(y - 19, 7, 1) },
    checkStaticRules: (input) => {
      const reasons: string[] = [];
      const rules = [
        'Age: 20 to 26 years at course commencement (unmarried below 25)',
        'Gender: Open to Male & Female candidates (Admin, Logistics, Accounts, Education, Met)',
        'Education: Any Graduation degree (subject to IAF 60% graduation aggregate norm)',
      ];
      if (input.maritalStatus !== 'unmarried') {
        // Married candidates 25+ can apply for GD Non-Tech if >25, but below 25 unmarried is mandatory
        // For clean clarity we still note the below-25 unmarried rule
      }
      return { ok: reasons.length === 0, reasons, rules };
    },
    checkTimingForCycle: (input, year, cycle) =>
      cycle === 1 ? input.expectedGradYear <= year : input.expectedGradYear <= year + 1,
  },
];

const CYCLE_YEARS = [2027, 2028, 2029, 2030, 2031, 2032] as const;

export function evaluateEligibility(input: EligibilityInput): EligibilityResult {
  const parsedDob = parseStrictDob(input.dob);
  if (!parsedDob) {
    return {
      isValidDob: false,
      dobError:
        input.dob.trim() === ''
          ? 'Enter your Date of Birth to compute eligible upcoming attempts through 2032.'
          : 'Please enter a valid Date of Birth between 1985 and 2016 (YYYY-MM-DD).',
      ageYearsOnRef: null,
      chronologicalAttempts: [],
      entryEvaluations: [],
    };
  }

  const refDate = new Date(Date.UTC(2026, 11, 6)); // Dec 6, 2026 baseline
  const ageYearsOnRef = Number(
    ((refDate.getTime() - parsedDob.getTime()) / (365.2425 * 24 * 60 * 60 * 1000)).toFixed(1)
  );

  if (ageYearsOnRef < 12 || ageYearsOnRef > 40) {
    return {
      isValidDob: false,
      dobError: 'Age must fall between 12 and 40 years to evaluate Indian Armed Forces officer cycles.',
      ageYearsOnRef,
      chronologicalAttempts: [],
      entryEvaluations: [],
    };
  }

  const chronologicalAttempts: ChronologicalAttempt[] = [];
  const attemptsByEntry = new Map<string, ChronologicalAttempt[]>();

  for (const year of CYCLE_YEARS) {
    // Order cycles chronologically within each year:
    // Feb: AFCAT 1 -> Apr: NDA I & CDS 1 -> Aug: AFCAT 2 -> Sep: NDA II & CDS 2
    const cycleSchedule: Array<{ examFamily: ExamFamily; cycle: 1 | 2 }> = [
      { examFamily: 'AFCAT', cycle: 1 },
      { examFamily: 'NDA', cycle: 1 },
      { examFamily: 'CDS', cycle: 1 },
      { examFamily: 'AFCAT', cycle: 2 },
      { examFamily: 'NDA', cycle: 2 },
      { examFamily: 'CDS', cycle: 2 },
    ];

    for (const slot of cycleSchedule) {
      const specs = ENTRY_SPECS.filter((s) => s.examFamily === slot.examFamily);
      for (const spec of specs) {
        const staticCheck = spec.checkStaticRules(input);
        if (!staticCheck.ok) continue;
        if (!spec.checkTimingForCycle(input, year, slot.cycle)) continue;

        const bounds = spec.dobBounds(year, slot.cycle, input.hasDgcaCpl);
        if (!dobWithin(input.dob, bounds.min, bounds.max)) continue;

        // AFCAT GD marital rule: below 25 must be unmarried
        if (
          (spec.entryKey === 'AFCAT_GD_TECH' || spec.entryKey === 'AFCAT_GD_NONTECH') &&
          input.maritalStatus === 'married'
        ) {
          const courseStartYear = year + 1;
          const birthYear = parsedDob.getUTCFullYear();
          const approxAgeAtStart = courseStartYear - birthYear;
          if (approxAgeAtStart < 25) continue;
        }

        const attempt: ChronologicalAttempt = {
          id: `${spec.entryKey}_${year}_${slot.cycle}`,
          examFamily: spec.examFamily,
          entryKey: spec.entryKey,
          label: spec.buildLabel(year, slot.cycle),
          examYear: year,
          cycleNumber: slot.cycle,
          examMonth: `${spec.examMonth(slot.cycle)} ${year}`,
          courseWindow: spec.courseWindow(year, slot.cycle),
          dobMin: bounds.min,
          dobMax: bounds.max,
          note: year >= 2027 ? 'Estimated cycle schedule' : 'Official cycle',
          isEstimate: true,
        };

        chronologicalAttempts.push(attempt);
        const existingList = attemptsByEntry.get(spec.entryKey) ?? [];
        existingList.push(attempt);
        attemptsByEntry.set(spec.entryKey, existingList);
      }
    }
  }

  const entryEvaluations: EntryEvaluation[] = ENTRY_SPECS.map((spec) => {
    const staticCheck = spec.checkStaticRules(input);
    const matches = attemptsByEntry.get(spec.entryKey) ?? [];
    const reasons = [...staticCheck.reasons];

    if (staticCheck.ok && matches.length === 0) {
      // Explain why no 2027-2032 cycles matched (either too old, too young until 2032, or graduation year too late)
      const earliestBounds = spec.dobBounds(2027, 1, input.hasDgcaCpl);
      const latestBounds = spec.dobBounds(2032, 2, input.hasDgcaCpl);
      if (input.dob < earliestBounds.min) {
        reasons.push(
          `Date of birth (${input.dob}) exceeds the upper age limit for 2027–2032 cycles (earliest eligible DOB for 2027 Cycle 1: ${earliestBounds.min}).`
        );
      } else if (input.dob > latestBounds.max) {
        reasons.push(
          `Too young for cycles up to 2032 (latest eligible DOB for 2032 Cycle 2: ${latestBounds.max}).`
        );
      } else {
        reasons.push(
          `Expected graduation year (${input.expectedGradYear}) falls outside your eligible age window for this entry.`
        );
      }
    }

    return {
      entryKey: spec.entryKey,
      examFamily: spec.examFamily,
      title: spec.title,
      academy: spec.academy,
      eligible: matches.length > 0,
      eligibleAttemptsCount: matches.length,
      nextAttemptLabel: matches[0]?.label ?? null,
      ruleBreakdown: staticCheck.rules,
      exclusionReasons: reasons,
    };
  });

  return {
    isValidDob: true,
    dobError: null,
    ageYearsOnRef,
    chronologicalAttempts,
    entryEvaluations,
  };
}
