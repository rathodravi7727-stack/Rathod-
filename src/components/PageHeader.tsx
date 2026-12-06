import React from 'react';

interface PageHeaderProps {
  category: string;
  title: string;
  description: string;
  meta?: string[];
  action?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  category,
  title,
  description,
  meta = [],
  action,
}) => {
  return (
    <section className="border-b border-slate-800/80 bg-[#0A121F]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
              <span className="text-[#D4AF37]">{category}</span>
              {meta.map((item, i) => (
                <React.Fragment key={i}>
                  <span aria-hidden="true">·</span>
                  <span>{item}</span>
                </React.Fragment>
              ))}
            </div>
            <h1
              className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-white leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              {title}
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              {description}
            </p>
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      </div>
    </section>
  );
};
