import React, { useMemo, useState } from 'react';
import { CheckSquare, Square } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ExamId, SYLLABUS_GROUPS } from '../data/examsData';
import { useAuth } from '../contexts/AuthContext';

export const SyllabusPage: React.FC = () => {
  const { progress, updateProgress } = useAuth();
  const [examFilter, setExamFilter] = useState<'ALL' | ExamId>('ALL');

  const visibleGroups = useMemo(() => {
    if (examFilter === 'ALL') return SYLLABUS_GROUPS;
    return SYLLABUS_GROUPS.filter((g) => g.examIds.includes(examFilter));
  }, [examFilter]);

  const allTopicIds = useMemo(
    () => visibleGroups.flatMap((g) => g.topics.map((t) => t.id)),
    [visibleGroups]
  );

  const completedCount = allTopicIds.filter((id) =>
    progress.completedTopics.includes(id)
  ).length;
  const pct = allTopicIds.length > 0 ? Math.round((completedCount / allTopicIds.length) * 100) : 0;

  const toggleTopic = (topicId: string) => {
    updateProgress((prev) => {
      const exists = prev.completedTopics.includes(topicId);
      const completedTopics = exists
        ? prev.completedTopics.filter((id) => id !== topicId)
        : [...prev.completedTopics, topicId];
      return { ...prev, completedTopics };
    });
  };

  return (
    <div>
      <PageHeader
        category="Study & Assessment"
        title="Complete Exam Syllabus Tracker"
        description="Priority-ranked syllabus across NDA, CDS, AFCAT, and OTA. Check off mastered chapters to track written readiness."
        meta={[`${completedCount}/${allTopicIds.length} Topics Completed`, `${pct}% Coverage`]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-[#0A121F] border border-slate-800 rounded-lg p-5">
          <div className="flex flex-wrap gap-2">
            {(['ALL', 'nda', 'cds', 'afcat', 'ota'] as const).map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => setExamFilter(ex)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded border transition-colors cursor-pointer ${
                  examFilter === ex
                    ? 'bg-[#D4AF37] text-[#060B14] border-[#D4AF37]'
                    : 'bg-[#101B2D] text-slate-300 border-slate-700 hover:border-slate-500'
                }`}
              >
                {ex === 'ALL' ? 'All Exams' : ex.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 min-w-[220px]">
            <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#34D399] transition-all duration-200"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="text-xs font-mono tabular-nums text-[#34D399] shrink-0">
              {pct}% Done
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleGroups.map((group) => (
            <div
              key={group.subject}
              className="bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xl font-display font-bold text-white">{group.subject}</h2>
                <span className="text-xs text-slate-400 font-mono">
                  {group.examIds.map((id) => id.toUpperCase()).join(' · ')}
                </span>
              </div>

              <div className="divide-y divide-slate-800/80">
                {group.topics.map((topic) => {
                  const done = progress.completedTopics.includes(topic.id);
                  return (
                    <div key={topic.id} className="py-3.5 flex items-start gap-3">
                      <button
                        type="button"
                        aria-label={`Mark ${topic.title} as ${done ? 'incomplete' : 'complete'}`}
                        onClick={() => toggleTopic(topic.id)}
                        className="mt-0.5 text-slate-400 hover:text-[#D4AF37] cursor-pointer shrink-0"
                      >
                        {done ? (
                          <CheckSquare className="w-5 h-5 text-[#34D399]" />
                        ) : (
                          <Square className="w-5 h-5" />
                        )}
                      </button>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <p
                            className={`text-sm font-semibold ${
                              done ? 'text-slate-400 line-through' : 'text-white'
                            }`}
                          >
                            {topic.title}
                          </p>
                          <span
                            className={`text-xs font-mono shrink-0 ${
                              topic.weightage === 'High'
                                ? 'text-[#34D399]'
                                : topic.weightage === 'Medium'
                                ? 'text-[#D4AF37]'
                                : 'text-slate-400'
                            }`}
                          >
                            {topic.weightage}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          {topic.subtopics.join(' · ')}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
