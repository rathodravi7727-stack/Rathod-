import React, { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { CATEGORIES_ORDER, SITE_PAGES, SitePageMeta } from '../data/siteMap';
import { useAuth } from '../contexts/AuthContext';

interface LayoutProps {
  currentPageId: string;
  onNavigate: (pageId: string) => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ currentPageId, onNavigate, children }) => {
  const { user, account } = useAuth();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent, page: SitePageMeta) => {
    e.preventDefault();
    setMegaOpen(false);
    setMobileOpen(false);
    onNavigate(page.id);
  };

  const navClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setMegaOpen(false);
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#060B14] text-[#E2E8F0]">
      <header className="sticky top-0 z-40 border-b border-slate-800 bg-[#060B14]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="/index.html"
            onClick={(e) => navClick(e, 'home')}
            className="text-xl sm:text-2xl font-display font-bold tracking-wide text-white hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded"
          >
            BRAVO FORGE
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300"
          >
            <a
              href="/age-eligibility.html"
              onClick={(e) => navClick(e, 'age-eligibility')}
              className={`hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                currentPageId === 'age-eligibility'
                  ? 'border-[#D4AF37] text-white'
                  : 'border-transparent'
              }`}
            >
              Eligibility
            </a>
            <a
              href="/cds.html"
              onClick={(e) => navClick(e, 'cds')}
              className={`hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                ['nda', 'cds', 'afcat', 'ota'].includes(currentPageId)
                  ? 'border-[#D4AF37] text-white'
                  : 'border-transparent'
              }`}
            >
              Exams
            </a>
            <a
              href="/pyq.html"
              onClick={(e) => navClick(e, 'pyq')}
              className={`hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                ['syllabus', 'roadmap', 'planner', 'pyq', 'mock-tests'].includes(currentPageId)
                  ? 'border-[#D4AF37] text-white'
                  : 'border-transparent'
              }`}
            >
              Practice
            </a>
            <a
              href="/ssb.html"
              onClick={(e) => navClick(e, 'ssb')}
              className={`hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                ['ssb', 'ppdt', 'tat', 'wat', 'srt'].includes(currentPageId)
                  ? 'border-[#D4AF37] text-white'
                  : 'border-transparent'
              }`}
            >
              SSB Centre
            </a>
            <button
              type="button"
              aria-expanded={megaOpen}
              onClick={() => setMegaOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1 hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 cursor-pointer ${
                megaOpen ? 'border-[#D4AF37] text-white' : 'border-transparent'
              }`}
            >
              <span>All Modules</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  megaOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
          </nav>

          {/* Zone 3: Primary action + mobile toggle */}
          <div className="flex items-center gap-3 shrink-0">
            {user ? (
              <a
                href="/dashboard.html"
                onClick={(e) => navClick(e, 'dashboard')}
                className="hidden sm:inline-flex items-center px-4 py-2 text-xs font-semibold bg-[#D4AF37] hover:bg-[#E5C158] text-[#060B14] rounded transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C158]"
              >
                {account?.displayName ? account.displayName.split(' ')[0] : 'Dashboard'}
              </a>
            ) : (
              <a
                href="/login.html"
                onClick={(e) => navClick(e, 'auth')}
                className="hidden sm:inline-flex items-center px-4 py-2 text-xs font-semibold bg-[#D4AF37] hover:bg-[#E5C158] text-[#060B14] rounded transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C158]"
              >
                Sign In
              </a>
            )}
            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden p-2 text-slate-300 hover:text-white rounded border border-slate-800 cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Mega-Menu */}
        {megaOpen && (
          <div className="hidden md:block border-t border-slate-800 bg-[#0A121F] shadow-2xl">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 grid grid-cols-4 gap-6">
              {CATEGORIES_ORDER.map((category) => {
                const pages = SITE_PAGES.filter((p) => p.category === category);
                return (
                  <div key={category} className="space-y-2.5">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                      {category}
                    </h3>
                    <ul className="space-y-1.5">
                      {pages.map((page) => (
                        <li key={page.id}>
                          <a
                            href={page.href}
                            onClick={(e) => handleLinkClick(e, page)}
                            className={`block text-sm transition-colors ${
                              currentPageId === page.id
                                ? 'text-white font-semibold'
                                : 'text-slate-300 hover:text-white'
                            }`}
                          >
                            {page.shortTitle}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-slate-800 bg-[#0A121F] max-h-[80vh] overflow-y-auto px-4 py-6 space-y-6">
            <div className="flex gap-3">
              <a
                href={user ? '/dashboard.html' : '/login.html'}
                onClick={(e) => navClick(e, user ? 'dashboard' : 'auth')}
                className="flex-1 text-center px-4 py-2.5 text-sm font-semibold bg-[#D4AF37] text-[#060B14] rounded"
              >
                {user ? 'Open Dashboard' : 'Sign In / Register'}
              </a>
              <a
                href="/age-eligibility.html"
                onClick={(e) => navClick(e, 'age-eligibility')}
                className="flex-1 text-center px-4 py-2.5 text-sm font-medium border border-slate-700 text-slate-200 rounded"
              >
                Age Calculator
              </a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {CATEGORIES_ORDER.map((category) => {
                const pages = SITE_PAGES.filter((p) => p.category === category);
                return (
                  <div key={category} className="space-y-2">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                      {category}
                    </h3>
                    <ul className="space-y-1.5">
                      {pages.map((page) => (
                        <li key={page.id}>
                          <a
                            href={page.href}
                            onClick={(e) => handleLinkClick(e, page)}
                            className={`block py-1 text-sm ${
                              currentPageId === page.id
                                ? 'text-white font-semibold'
                                : 'text-slate-300'
                            }`}
                          >
                            {page.shortTitle}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-slate-800 bg-[#0A121F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-800/80 pb-6">
            <div>
              <p className="text-xl font-display font-bold tracking-wide text-white">
                BRAVO FORGE
              </p>
              <p className="text-sm text-slate-400 mt-1">
                One Platform. One Mission. Every Defence Aspirant&apos;s Journey.
              </p>
            </div>
            <p className="text-xs text-slate-400">
              29 Integrated Modules · NDA · CDS · AFCAT · OTA · SSB · Medical &amp; Fitness
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {CATEGORIES_ORDER.map((category) => {
              const pages = SITE_PAGES.filter((p) => p.category === category);
              return (
                <div key={category} className="space-y-2.5">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                    {category}
                  </h4>
                  <ul className="space-y-1.5">
                    {pages.map((page) => (
                      <li key={page.id}>
                        <a
                          href={page.href}
                          onClick={(e) => handleLinkClick(e, page)}
                          className="text-xs sm:text-sm text-slate-400 hover:text-white transition-colors"
                        >
                          {page.shortTitle}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="border-t border-slate-800/80 pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-slate-400">
            <p>
              Guidance Disclaimer: Eligibility brackets, syllabus weightages, and medical criteria
              are compiled for aspirant guidance. Official UPSC (upsc.gov.in), Indian Air Force
              (afcat.cdac.in), and Service HQ notifications remain the sole final authority.
            </p>
            <p className="shrink-0 text-slate-500">BRAVO FORGE</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
