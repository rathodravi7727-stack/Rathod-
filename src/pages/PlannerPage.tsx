import React, { useState } from 'react';
import { CheckCircle2, Circle, Plus, Trash2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useAuth } from '../contexts/AuthContext';
import { PlannerTask } from '../data/storage';

export const PlannerPage: React.FC = () => {
  const { progress, updateProgress, user } = useAuth();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<PlannerTask['category']>('Written');
  const [filterCat, setFilterCat] = useState<'ALL' | PlannerTask['category']>('ALL');

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = title.trim();
    if (!clean) return;
    const newTask: PlannerTask = {
      id: `task_${Date.now()}`,
      title: clean.slice(0, 140),
      category,
      done: false,
    };
    updateProgress((prev) => ({
      ...prev,
      plannerTasks: [newTask, ...prev.plannerTasks].slice(0, 60),
    }));
    setTitle('');
  };

  const toggleTask = (id: string) => {
    updateProgress((prev) => ({
      ...prev,
      plannerTasks: prev.plannerTasks.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      ),
    }));
  };

  const deleteTask = (id: string) => {
    updateProgress((prev) => ({
      ...prev,
      plannerTasks: prev.plannerTasks.filter((t) => t.id !== id),
    }));
  };

  const visibleTasks =
    filterCat === 'ALL'
      ? progress.plannerTasks
      : progress.plannerTasks.filter((t) => t.category === filterCat);

  const completedCount = progress.plannerTasks.filter((t) => t.done).length;

  return (
    <div>
      <PageHeader
        category="Study & Assessment"
        title="Daily Study Planner"
        description="Structure your daily written study blocks, current affairs reading, SSB practice, and physical training. Changes persist automatically."
        meta={[
          `${completedCount}/${progress.plannerTasks.length} Completed`,
          user ? 'Synced to Cloud Account' : 'Saved Locally',
        ]}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <form
          onSubmit={addTask}
          className="bg-[#0A121F] border border-slate-800 rounded-lg p-5 flex flex-col sm:flex-row gap-3"
        >
          <div className="flex-1">
            <label htmlFor="planner-title" className="sr-only">
              Study task description
            </label>
            <input
              id="planner-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Add mission task (e.g., 30 CDS Mensuration PYQs + 4 km run)..."
              maxLength={140}
              className="w-full bg-[#101B2D] border border-slate-700 rounded px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>
          <label htmlFor="planner-category" className="sr-only">
            Task category
          </label>
          <select
            id="planner-category"
            value={category}
            onChange={(e) => setCategory(e.target.value as PlannerTask['category'])}
            className="bg-[#101B2D] border border-slate-700 rounded px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
          >
            <option value="Written">Written</option>
            <option value="GK & English">GK &amp; English</option>
            <option value="SSB">SSB</option>
            <option value="Fitness">Fitness</option>
          </select>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 bg-[#D4AF37] hover:bg-[#E5C158] text-[#060B14] text-sm font-semibold rounded transition-colors cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Add Task</span>
          </button>
        </form>

        <div className="flex flex-wrap gap-2">
          {(['ALL', 'Written', 'GK & English', 'SSB', 'Fitness'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilterCat(cat)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded border transition-colors cursor-pointer ${
                filterCat === cat
                  ? 'bg-[#D4AF37] text-[#060B14] border-[#D4AF37]'
                  : 'bg-[#0A121F] text-slate-300 border-slate-800 hover:border-slate-600'
              }`}
            >
              {cat === 'ALL' ? 'All Categories' : cat}
            </button>
          ))}
        </div>

        <div className="bg-[#0A121F] border border-slate-800 rounded-lg divide-y divide-slate-800/80">
          {visibleTasks.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-400">
              No study tasks in this category yet. Add one above to structure today&apos;s session.
            </div>
          ) : (
            visibleTasks.map((task) => (
              <div
                key={task.id}
                className="p-4 flex items-center justify-between gap-4 hover:bg-[#101B2D]/40"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <button
                    type="button"
                    aria-label={`Mark "${task.title}" as ${task.done ? 'incomplete' : 'complete'}`}
                    onClick={() => toggleTask(task.id)}
                    className="mt-0.5 text-slate-400 hover:text-[#34D399] cursor-pointer shrink-0"
                  >
                    {task.done ? (
                      <CheckCircle2 className="w-5 h-5 text-[#34D399]" />
                    ) : (
                      <Circle className="w-5 h-5" />
                    )}
                  </button>
                  <div className="min-w-0">
                    <p
                      className={`text-sm font-medium ${
                        task.done ? 'line-through text-slate-500' : 'text-white'
                      }`}
                    >
                      {task.title}
                    </p>
                    <p className="text-xs text-[#D4AF37] mt-0.5">{task.category}</p>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label={`Delete task "${task.title}"`}
                  onClick={() => deleteTask(task.id)}
                  className="p-2 text-slate-400 hover:text-rose-400 cursor-pointer shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
