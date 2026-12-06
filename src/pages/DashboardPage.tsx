import React from 'react';
import { ArrowRight, CheckCircle2, Flame } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useAuth } from '../contexts/AuthContext';
import { evaluateEligibility } from '../data/eligibilityEngine';
import { SYLLABUS_GROUPS } from '../data/examsData';

interface DashboardPageProps {
  onNavigate: (pageId: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ onNavigate }) => {
  const { user, account, eligibilityInput, progress } = useAuth();

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    onNavigate(id);
  };

  const eligibility = evaluateEligibility(eligibilityInput);
  const totalTopics = SYLLABUS_GROUPS.reduce((acc, g) => acc + g.topics.length, 0);
  const completedTasks = progress.plannerTasks.filter((t) => t.done).length;
  const pyqAcc =
    progress.pyqAttempted > 0
      ? Math.round((progress.pyqCorrect / progress.pyqAttempted) * 100)
      : 0;

  return (
    <div>
      <PageHeader
        category="Aspirant Portal"
        title={
          account?.displayName
            ? `${account.displayName} — Command Dashboard`
            : 'Aspirant Command Dashboard'
        }
        description="Track your daily preparation streak, syllabus completion, PYQ accuracy, mock scores, and upcoming eligible exam cycles."
        meta={[
          user ? 'Cloud Sync Active' : 'Local Session',
          `Target: ${account?.targetExam ?? 'All Officer Entries'}`,
        ]}
        action={
          <div className="flex flex-wrap gap-2">
            <a
              href="/profile.html"
              onClick={(e) => go(e, 'profile')}
              className="px-4 py-2 border border-slate-700 hover:border-slate-500 text-xs font-medium text-slate-200 rounded"
            >
              Edit Dossier
            </a>
            {!user && (
              <a
                href="/login.html"
                onClick={(e) => go(e, 'auth')}
                className="px-4 py-2 bg-[#D4AF37] hover:bg-[#E5C158] text-[#060B14] text-xs font-semibold rounded"
              >
                Sign In to Sync
              </a>
            )}
          </div>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* 4 Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#0A121F] border border-slate-800 rounded-lg p-5 space-y-1">
            <p className="text-xs text-slate-400 inline-flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
              <span>Preparation Streak</span>
            </p>
            <p className="text-3xl font-display font-bold text-white tabular-nums">
              {progress.streakDays} {progress.streakDays === 1 ? 'Day' : 'Days'}
            </p>
          </div>

          <div className="bg-[#0A121F] border border-slate-800 rounded-lg p-5 space-y-1">
            <p className="text-xs text-slate-400">Syllabus Coverage</p>
            <p className="text-3xl font-display font-bold text-[#34D399] tabular-nums">
              {progress.completedTopics.length} / {totalTopics}
            </p>
          </div>

          <div className="bg-[#0A121F] border border-slate-800 rounded-lg p-5 space-y-1">
            <p className="text-xs text-slate-400">PYQ Accuracy</p>
            <p className="text-3xl font-display font-bold text-[#D4AF37] tabular-nums">
              {pyqAcc}%{' '}
              <span className="text-xs font-mono text-slate-400">
                ({progress.pyqAttempted} solved)
              </span>
            </p>
          </div>

          <div className="bg-[#0A121F] border border-slate-800 rounded-lg p-5 space-y-1">
            <p className="text-xs text-slate-400">Eligible Attempts (to 2032)</p>
            <p className="text-3xl font-display font-bold text-white tabular-nums">
              {eligibility.chronologicalAttempts.length}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Next Eligible Attempts + Planner Preview */}
          <div className="lg:col-span-6 bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-display font-bold text-white">
                Next Eligible Cycles
              </h2>
              <a
                href="/age-eligibility.html"
                onClick={(e) => go(e, 'age-eligibility')}
                className="text-xs font-semibold text-[#D4AF37]"
              >
                Full Timeline →
              </a>
            </div>
            {eligibility.chronologicalAttempts.length === 0 ? (
              <p className="text-sm text-slate-400">
                Update your Date of Birth and Education in the Age Calculator or Dossier to view your eligible cycles.
              </p>
            ) : (
              <ul className="divide-y divide-slate-800/80">
                {eligibility.chronologicalAttempts.slice(0, 5).map((att) => (
                  <li key={att.id} className="py-2.5 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-sm text-[#34D399] font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{att.label}</span>
                    </span>
                    <span className="text-xs font-mono tabular-nums text-slate-400 shrink-0">
                      {att.examMonth}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="lg:col-span-6 bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-display font-bold text-white">
                Daily Planner ({completedTasks}/{progress.plannerTasks.length})
              </h2>
              <a
                href="/planner.html"
                onClick={(e) => go(e, 'planner')}
                className="text-xs font-semibold text-[#D4AF37]"
              >
                Manage Tasks →
              </a>
            </div>
            <ul className="divide-y divide-slate-800/80 text-sm">
              {progress.plannerTasks.slice(0, 5).map((task) => (
                <li key={task.id} className="py-2.5 flex items-center justify-between gap-3">
                  <span className={task.done ? 'line-through text-slate-500' : 'text-slate-200'}>
                    {task.title}
                  </span>
                  <span className="text-xs font-mono text-[#D4AF37] shrink-0">{task.category}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Recent Mock Scores & SSB Practice Log */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-display font-bold text-white">
                Recent Mock Scores ({progress.mockScores.length})
              </h2>
              <a
                href="/mock-tests.html"
                onClick={(e) => go(e, 'mock-tests')}
                className="text-xs font-semibold text-[#D4AF37]"
              >
                All Mock Tests →
              </a>
            </div>
            {progress.mockScores.length === 0 ? (
              <p className="text-sm text-slate-400">
                Complete a timed mock test to record your net score and accuracy progression here.
              </p>
            ) : (
              <ul className="divide-y divide-slate-800/80 text-sm">
                {progress.mockScores.slice(0, 5).map((m) => (
                  <li key={m.id} className="py-2.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-slate-200 font-medium truncate">{m.title}</p>
                      <p className="text-xs font-mono text-slate-500">{m.date}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-mono tabular-nums text-[#34D399] font-semibold">
                        {m.score} / {m.maxScore}
                      </p>
                      <p className="text-xs font-mono tabular-nums text-slate-400">
                        {m.accuracyPct}% acc
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="lg:col-span-6 bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-display font-bold text-white">
                Saved SSB Practice Log ({progress.ssbHistory.length})
              </h2>
              <a
                href="/ppdt.html"
                onClick={(e) => go(e, 'ppdt')}
                className="text-xs font-semibold text-[#D4AF37]"
              >
                Open SSB Studio →
              </a>
            </div>
            {progress.ssbHistory.length === 0 ? (
              <p className="text-sm text-slate-400">
                Save stories or responses in PPDT, TAT, WAT, or SRT to review your recent entries here.
              </p>
            ) : (
              <ul className="divide-y divide-slate-800/80 text-sm">
                {progress.ssbHistory.slice(0, 4).map((entry) => (
                  <li key={entry.id} className="py-2.5 space-y-1">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-mono uppercase text-[#D4AF37]">
                        {entry.type} · {entry.promptTitle}
                      </span>
                      <span className="text-xs font-mono text-slate-500 shrink-0">
                        {entry.createdAt}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 line-clamp-2">{entry.response}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Mock & SSB Quick Resume */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { id: 'pyq', title: 'Continue PYQ Drills', desc: 'Sharpen Maths, English, GK & Reasoning accuracy.' },
            { id: 'mock-tests', title: 'Attempt Timed Mock', desc: 'Test speed & negative marking control.' },
            { id: 'ppdt', title: 'Practice SSB PPDT', desc: 'Write a 4-minute story and get OLQ feedback.' },
          ].map((card) => (
            <a
              key={card.id}
              href={`/${card.id}.html`}
              onClick={(e) => go(e, card.id)}
              className="group bg-[#0A121F] hover:bg-[#101B2D] border border-slate-800 rounded-lg p-5 flex items-center justify-between gap-4 transition-colors"
            >
              <div>
                <h3 className="text-lg font-display font-bold text-white group-hover:text-[#D4AF37]">
                  {card.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1">{card.desc}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
