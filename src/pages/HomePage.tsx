import React from 'react';
import { ArrowRight, Calendar, Compass, ShieldCheck } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { SITE_IMAGES } from '../data/images';
import { PROBLEM_MODULES } from '../data/siteMap';
import { UPCOMING_EXAMS } from '../data/examsData';
import { useAuth } from '../contexts/AuthContext';

interface HomePageProps {
  onNavigate: (pageId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { user } = useAuth();

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0">
          <SafeImage
            src={SITE_IMAGES.heroHimalayanJet}
            alt="Supersonic fighter aircraft banking over snow-capped Himalayan mountain ridges at dawn"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#060B14] via-[#060B14]/88 to-[#060B14]/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#060B14] via-transparent to-[#060B14]/40"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
          <div className="max-w-2xl space-y-6">
            <p className="text-xs sm:text-sm font-medium tracking-wider uppercase text-[#D4AF37]">
              Indian Armed Forces Officer Preparation
            </p>
            <h1
              className="text-4xl sm:text-6xl font-display font-bold tracking-tight text-white leading-[1.04]"
              style={{ textWrap: 'balance' }}
            >
              One Platform. One Mission. Every Defence Aspirant&apos;s Journey.
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              From verifying your exact age attempts through 2032 to cracking NDA, CDS, AFCAT, OTA,
              the 5-day SSB interview, and medical standards — unified in one disciplined workspace.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="/age-eligibility.html"
                onClick={(e) => go(e, 'age-eligibility')}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#D4AF37] hover:bg-[#E5C158] text-[#060B14] font-semibold text-sm rounded transition-colors whitespace-nowrap"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Check Age &amp; Eligibility</span>
              </a>
              <a
                href="/career-finder.html"
                onClick={(e) => go(e, 'career-finder')}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#0A121F]/90 hover:bg-[#101B2D] border border-slate-700 text-white font-medium text-sm rounded transition-colors whitespace-nowrap"
              >
                <Compass className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                <span>Find Your Officer Entry</span>
              </a>
              <a
                href={user ? '/dashboard.html' : '/login.html'}
                onClick={(e) => go(e, user ? 'dashboard' : 'auth')}
                className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-slate-200 hover:text-[#D4AF37] transition-colors whitespace-nowrap"
              >
                <span>{user ? 'Open Aspirant Dashboard' : 'Sign In / Register'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Stats Strip */}
      <section className="border-b border-slate-800 bg-[#0A121F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-1">
            <p className="text-2xl sm:text-3xl font-display font-bold text-white tabular-nums">
              29 Modules
            </p>
            <p className="text-xs text-slate-400">
              End-to-end coverage from eligibility to academy reporting
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-2xl sm:text-3xl font-display font-bold text-[#D4AF37] tabular-nums">
              18 Problems Solved
            </p>
            <p className="text-xs text-slate-400">
              Built around real written, SSB, medical &amp; fitness hurdles
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-2xl sm:text-3xl font-display font-bold text-white tabular-nums">
              2027 – 2032
            </p>
            <p className="text-xs text-slate-400">
              Multi-year attempt timeline for NDA, CDS &amp; AFCAT cycles
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-2xl sm:text-3xl font-display font-bold text-[#34D399] tabular-nums">
              4 Officer Tracks
            </p>
            <p className="text-xs text-slate-400">
              NDA · CDS (IMA / INA / AFA) · AFCAT · OTA Short Service
            </p>
          </div>
        </div>
      </section>

      {/* 18 Problem-Solved Modules Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
              Mission Architecture
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">
              18 Real Aspirant Roadblocks, Solved in One Place
            </h2>
            <p className="text-sm text-slate-400">
              Select any challenge below to open its dedicated tool, rule breakdown, or practice lab.
            </p>
          </div>
          <a
            href="/syllabus.html"
            onClick={(e) => go(e, 'syllabus')}
            className="text-sm font-medium text-[#D4AF37] hover:text-[#E5C158] inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <span>Explore Master Syllabus</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PROBLEM_MODULES.slice(0, 18).map((mod, idx) => (
            <a
              key={mod.id}
              href={mod.href}
              onClick={(e) => go(e, mod.id)}
              className="group bg-[#0A121F] hover:bg-[#101B2D] border border-slate-800 hover:border-slate-700 rounded-lg p-5 transition-colors flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>{mod.category}</span>
                  <span className="font-mono tabular-nums text-slate-500">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="text-xl font-display font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                  {mod.shortTitle}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {mod.problemSolved}
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-800/70 text-xs font-medium text-[#D4AF37]">
                <span>Open Module</span>
                <ArrowRight
                  className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Upcoming Exam Calendar Teaser + Academy Feature */}
      <section className="border-t border-slate-800 bg-[#0A121F]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-[#0A121F] border border-slate-800 rounded-lg p-6 space-y-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                  2027 Examination Horizon
                </p>
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-white mt-1">
                  Upcoming Officer Entry Schedule
                </h2>
              </div>
              <a
                href="/notifications.html"
                onClick={(e) => go(e, 'notifications')}
                className="text-xs font-semibold text-[#D4AF37] hover:text-[#E5C158] whitespace-nowrap"
              >
                Full Deadlines →
              </a>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-800 text-xs text-slate-400">
                    <th className="pb-3 font-medium">Examination</th>
                    <th className="pb-3 font-medium">Apply Window</th>
                    <th className="pb-3 font-medium">Exam Month</th>
                    <th className="pb-3 font-medium">Course Start</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {UPCOMING_EXAMS.map((item) => (
                    <tr key={item.exam} className="hover:bg-[#101B2D]/60">
                      <td className="py-3 pr-3 font-medium text-white">
                        <a
                          href={`/${item.pageId}.html`}
                          onClick={(e) => go(e, item.pageId)}
                          className="hover:text-[#D4AF37] transition-colors"
                        >
                          {item.exam}
                        </a>
                      </td>
                      <td className="py-3 pr-3 text-slate-300 font-mono text-xs tabular-nums">
                        {item.notificationWindow}
                      </td>
                      <td className="py-3 pr-3 text-[#D4AF37] font-mono text-xs tabular-nums">
                        {item.examWindow}
                      </td>
                      <td className="py-3 text-[#34D399] font-mono text-xs tabular-nums">
                        {item.courseStart}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-400">
              Schedule windows reflect standard annual UPSC &amp; IAF cycles. Always confirm exact
              closing dates in official notifications.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#0A121F] border border-slate-800 rounded-lg overflow-hidden flex flex-col">
            <div className="h-52 relative">
              <SafeImage
                src={SITE_IMAGES.academyNdaQuadrangle}
                alt="Historic sandstone NDA academy main quadrangle overlooking ceremonial parade ground"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0A121F] via-transparent to-transparent"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                  Commissioning Pathway
                </p>
                <h3 className="text-2xl font-display font-bold text-white">
                  Inside NDA, IMA, OTA, INA &amp; AFA
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Explore academy training terms, degree awards, Rs. 56,100 monthly cadet stipend,
                  and what happens on day one after SSB &amp; medical merit.
                </p>
              </div>
              <div className="flex items-center justify-between pt-2">
                <a
                  href="/academies.html"
                  onClick={(e) => go(e, 'academies')}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#101B2D] hover:bg-slate-800 border border-slate-700 text-sm font-medium text-white rounded transition-colors"
                >
                  <ShieldCheck className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>Read Academy Guides</span>
                </a>
                <a
                  href="/medical.html"
                  onClick={(e) => go(e, 'medical')}
                  className="text-xs font-medium text-slate-300 hover:text-[#D4AF37]"
                >
                  Medical Standards →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
