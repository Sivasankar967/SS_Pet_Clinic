import React, { useEffect } from 'react';
import Lenis from 'lenis';
import { AnimatePresence, motion } from 'motion/react';
import { ClinicProvider, useClinic } from './context/ClinicContext';
import { SiteHeader } from './components/layout/SiteHeader';
import { SiteFooter } from './components/layout/SiteFooter';
import { CartDrawer } from './components/layout/CartDrawer';
import { AiAssistantWidget } from './components/layout/AiAssistantWidget';
import { ToastStack } from './components/layout/ToastStack';
import { HomePage } from './pages/HomePage';
import { AnimalWorldPage } from './pages/AnimalWorldPage';
import { ServicesPage } from './pages/ServicesPage';
import { BookingPage } from './pages/BookingPage';
import { StorePage } from './pages/StorePage';
import { MembershipPage } from './pages/MembershipPage';
import { PassportPage } from './pages/PassportPage';
import { CommunityPage } from './pages/CommunityPage';
import { KnowledgePage } from './pages/KnowledgePage';
import { usePrefersReducedMotion } from './utils/format';

const AppShell: React.FC = () => {
  const { route } = useClinic();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.2,
    });
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reducedMotion]);

  const renderPage = () => {
    switch (route) {
      case '/worlds/paw-kingdom':
        return <AnimalWorldPage slug="paw-kingdom" />;
      case '/worlds/whisker-garden':
        return <AnimalWorldPage slug="whisker-garden" />;
      case '/worlds/feather-paradise':
        return <AnimalWorldPage slug="feather-paradise" />;
      case '/services':
        return <ServicesPage />;
      case '/booking':
        return <BookingPage />;
      case '/store':
        return <StorePage />;
      case '/membership':
        return <MembershipPage />;
      case '/passport':
        return <PassportPage />;
      case '/community':
        return <CommunityPage />;
      case '/knowledge':
        return <KnowledgePage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <SiteHeader />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={route}
            initial={reducedMotion ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <SiteFooter />
      <CartDrawer />
      <AiAssistantWidget />
      <ToastStack />
    </div>
  );
};

export default function App() {
  return (
    <ClinicProvider>
      <AppShell />
    </ClinicProvider>
  );
}
