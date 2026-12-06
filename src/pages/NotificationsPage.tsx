import React from 'react';
import { Calendar, ExternalLink } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { NOTIFICATIONS_DATA } from '../data/examsData';

interface NotificationsPageProps {
  onNavigate: (pageId: string) => void;
}

export const NotificationsPage: React.FC<NotificationsPageProps> = ({ onNavigate }) => {
  return (
    <div>
      <PageHeader
        category="Updates & Academies"
        title="Exam Notifications & Application Deadlines"
        description="Consolidated UPSC NDA, CDS, and IAF AFCAT application windows, admit card release timelines, and document readiness checklists."
        meta={['2027 Examination Windows', 'UPSC & IAF']}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {NOTIFICATIONS_DATA.map((item) => (
            <div
              key={item.id}
              className="bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <p className="text-xs font-mono text-[#D4AF37]">{item.authority}</p>
                <h2 className="text-2xl font-display font-bold text-white">{item.exam}</h2>

                <div className="space-y-2 text-xs font-mono tabular-nums">
                  <p className="text-slate-300">
                    Apply Window: <span className="text-[#34D399]">{item.applyWindow}</span>
                  </p>
                  <p className="text-slate-300">
                    Admit Card: <span className="text-slate-200">{item.admitCard}</span>
                  </p>
                  <p className="text-slate-300">
                    Exam Dates: <span className="text-[#D4AF37]">{item.examDates}</span>
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-800/80 space-y-1.5">
                  <p className="text-xs font-semibold text-slate-300">Document Checklist</p>
                  <ul className="space-y-1 text-xs text-slate-400">
                    {item.checklist.map((docItem, idx) => (
                      <li key={idx}>• {docItem}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                <a
                  href={`/${item.pageId}.html`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.pageId);
                  }}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#D4AF37] hover:text-[#E5C158]"
                >
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Open Exam Guide →</span>
                </a>
                <a
                  href={item.authority.includes('afcat') ? 'https://afcat.cdac.in' : 'https://upsc.gov.in'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-400 hover:text-white"
                >
                  <span>Official Portal</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
