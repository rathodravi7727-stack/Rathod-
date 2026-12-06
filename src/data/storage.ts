import { DEFAULT_ELIGIBILITY_INPUT, EligibilityInput } from './eligibilityEngine';
import { DEFAULT_PLANNER_TASKS } from './examsData';

export interface PlannerTask {
  id: string;
  title: string;
  category: 'Written' | 'GK & English' | 'SSB' | 'Fitness';
  done: boolean;
}

export interface MockScoreEntry {
  id: string;
  testId: string;
  title: string;
  score: number;
  maxScore: number;
  accuracyPct: number;
  date: string;
}

export interface SsbPracticeEntry {
  id: string;
  type: 'ppdt' | 'tat' | 'wat' | 'srt';
  promptTitle: string;
  response: string;
  createdAt: string;
}

export interface AspirantProgressState {
  completedTopics: string[];
  plannerTasks: PlannerTask[];
  pyqAttempted: number;
  pyqCorrect: number;
  mockScores: MockScoreEntry[];
  ssbHistory: SsbPracticeEntry[];
  streakDays: number;
  lastActiveDate: string;
}

const KEYS = {
  ELIGIBILITY: 'bravo_forge_v1_eligibility',
  PROGRESS: 'bravo_forge_v1_progress',
  CAREER_FILTER: 'bravo_forge_v1_career',
};

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export function getDefaultProgress(): AspirantProgressState {
  return {
    completedTopics: [],
    plannerTasks: DEFAULT_PLANNER_TASKS,
    pyqAttempted: 0,
    pyqCorrect: 0,
    mockScores: [],
    ssbHistory: [],
    streakDays: 1,
    lastActiveDate: todayIso(),
  };
}

export function loadEligibilityInput(): EligibilityInput {
  if (typeof window === 'undefined') return DEFAULT_ELIGIBILITY_INPUT;
  try {
    const raw = window.localStorage.getItem(KEYS.ELIGIBILITY);
    if (!raw) return DEFAULT_ELIGIBILITY_INPUT;
    const parsed = JSON.parse(raw) as Partial<EligibilityInput>;
    return { ...DEFAULT_ELIGIBILITY_INPUT, ...parsed };
  } catch {
    return DEFAULT_ELIGIBILITY_INPUT;
  }
}

export function saveEligibilityInput(input: EligibilityInput): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(KEYS.ELIGIBILITY, JSON.stringify(input));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadProgressState(): AspirantProgressState {
  const fallback = getDefaultProgress();
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(KEYS.PROGRESS);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<AspirantProgressState>;
    return {
      ...fallback,
      ...parsed,
      completedTopics: Array.isArray(parsed.completedTopics) ? parsed.completedTopics.slice(0, 150) : [],
      plannerTasks: Array.isArray(parsed.plannerTasks) ? parsed.plannerTasks.slice(0, 60) : DEFAULT_PLANNER_TASKS,
      mockScores: Array.isArray(parsed.mockScores) ? parsed.mockScores.slice(0, 30) : [],
      ssbHistory: Array.isArray(parsed.ssbHistory) ? parsed.ssbHistory.slice(0, 20) : [],
    };
  } catch {
    return fallback;
  }
}

export function saveProgressState(state: AspirantProgressState): AspirantProgressState {
  const today = todayIso();
  let streakDays = state.streakDays || 1;
  if (state.lastActiveDate && state.lastActiveDate !== today) {
    const prev = new Date(state.lastActiveDate).getTime();
    const curr = new Date(today).getTime();
    const diffDays = Math.round((curr - prev) / (24 * 60 * 60 * 1000));
    if (diffDays === 1) {
      streakDays += 1;
    } else if (diffDays > 1) {
      streakDays = 1;
    }
  }
  const updated: AspirantProgressState = {
    ...state,
    streakDays,
    lastActiveDate: today,
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(KEYS.PROGRESS, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
  }
  return updated;
}
