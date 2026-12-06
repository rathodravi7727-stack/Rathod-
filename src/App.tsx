import React, { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { AuthProvider } from './contexts/AuthContext';
import { getPageById, resolvePageIdFromPath } from './data/siteMap';

import { HomePage } from './pages/HomePage';
import { CareerFinderPage } from './pages/CareerFinderPage';
import { AgeEligibilityPage } from './pages/AgeEligibilityPage';
import { EligibilityCheckerPage } from './pages/EligibilityCheckerPage';
import { ExamPrepPage } from './pages/ExamPrepPage';
import { SyllabusPage } from './pages/SyllabusPage';
import { RoadmapPage } from './pages/RoadmapPage';
import { PlannerPage } from './pages/PlannerPage';
import { PyqPage } from './pages/PyqPage';
import { MockTestsPage } from './pages/MockTestsPage';
import { SsbCentrePage } from './pages/SsbCentrePage';
import { PpdtPage } from './pages/PpdtPage';
import { TatPage } from './pages/TatPage';
import { WatPage } from './pages/WatPage';
import { SrtPage } from './pages/SrtPage';
import { MedicalHubPage } from './pages/MedicalHubPage';
import { KnockKneesPage } from './pages/KnockKneesPage';
import { FlatFeetPage } from './pages/FlatFeetPage';
import { EyesightPage } from './pages/EyesightPage';
import { FitnessPage } from './pages/FitnessPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { CurrentAffairsPage } from './pages/CurrentAffairsPage';
import { AcademiesPage } from './pages/AcademiesPage';
import { DashboardPage } from './pages/DashboardPage';
import { ProfilePage } from './pages/ProfilePage';
import { AuthPage } from './pages/AuthPage';

interface AppProps {
  pageId?: string;
}

function AppContent({ pageId: initialPropPageId }: AppProps) {
  const [activePageId, setActivePageId] = useState<string>(() => {
    if (initialPropPageId) return initialPropPageId;
    if (typeof window !== 'undefined') {
      return resolvePageIdFromPath(window.location.pathname);
    }
    return 'home';
  });

  useEffect(() => {
    const meta = getPageById(activePageId);
    document.title = `${meta.title} | BRAVO FORGE`;
  }, [activePageId]);

  useEffect(() => {
    const onPopState = () => {
      setActivePageId(resolvePageIdFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((nextId: string) => {
    const meta = getPageById(nextId);
    setActivePageId(meta.id);
    if (typeof window !== 'undefined') {
      window.history.pushState({ pageId: meta.id }, '', meta.href);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const renderPage = () => {
    switch (activePageId) {
      case 'home':
        return <HomePage onNavigate={navigate} />;
      case 'career-finder':
        return <CareerFinderPage onNavigate={navigate} />;
      case 'age-eligibility':
        return <AgeEligibilityPage onNavigate={navigate} />;
      case 'eligibility-checker':
        return <EligibilityCheckerPage onNavigate={navigate} />;
      case 'nda':
        return <ExamPrepPage examId="nda" onNavigate={navigate} />;
      case 'cds':
        return <ExamPrepPage examId="cds" onNavigate={navigate} />;
      case 'afcat':
        return <ExamPrepPage examId="afcat" onNavigate={navigate} />;
      case 'ota':
        return <ExamPrepPage examId="ota" onNavigate={navigate} />;
      case 'syllabus':
        return <SyllabusPage />;
      case 'roadmap':
        return <RoadmapPage onNavigate={navigate} />;
      case 'planner':
        return <PlannerPage />;
      case 'pyq':
        return <PyqPage />;
      case 'mock-tests':
        return <MockTestsPage />;
      case 'ssb':
        return <SsbCentrePage onNavigate={navigate} />;
      case 'ppdt':
        return <PpdtPage />;
      case 'tat':
        return <TatPage />;
      case 'wat':
        return <WatPage />;
      case 'srt':
        return <SrtPage />;
      case 'medical':
        return <MedicalHubPage onNavigate={navigate} />;
      case 'knock-knees':
        return <KnockKneesPage onNavigate={navigate} />;
      case 'flat-feet':
        return <FlatFeetPage onNavigate={navigate} />;
      case 'eyesight':
        return <EyesightPage onNavigate={navigate} />;
      case 'fitness':
        return <FitnessPage />;
      case 'notifications':
        return <NotificationsPage onNavigate={navigate} />;
      case 'current-affairs':
        return <CurrentAffairsPage />;
      case 'academies':
        return <AcademiesPage />;
      case 'dashboard':
        return <DashboardPage onNavigate={navigate} />;
      case 'profile':
        return <ProfilePage onNavigate={navigate} />;
      case 'auth':
        return <AuthPage onNavigate={navigate} />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <Layout currentPageId={activePageId} onNavigate={navigate}>
      {renderPage()}
    </Layout>
  );
}

export default function App({ pageId }: AppProps) {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <AuthProvider>
          <AppContent pageId={pageId} />
        </AuthProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}
