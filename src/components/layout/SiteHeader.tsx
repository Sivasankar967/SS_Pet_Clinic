import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Menu,
  Phone,
  ShoppingBag,
  X,
  Zap,
} from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';
import { BrandCrest } from '../illustrations/AnimalArtwork';
import { CLINIC_INFO } from '../../data/clinicData';
import { RoutePath } from '../../types';

const PRIMARY_NAV: { label: string; path: RoutePath }[] = [
  { label: 'Worlds', path: '/worlds/paw-kingdom' },
  { label: 'Services', path: '/services' },
  { label: 'Store', path: '/store' },
  { label: 'Membership', path: '/membership' },
  { label: 'Passport', path: '/passport' },
];

const MENU_GROUPS: {
  title: string;
  items: { label: string; subtitle: string; path: RoutePath; accent?: string }[];
}[] = [
  {
    title: 'Animal Worlds',
    items: [
      { label: 'Paw Kingdom', subtitle: 'Dog healthcare & mobility', path: '/worlds/paw-kingdom', accent: '#C86135' },
      { label: 'Whisker Garden', subtitle: 'Dog-free feline sanctuary', path: '/worlds/whisker-garden', accent: '#3B6655' },
      { label: 'Feather Paradise', subtitle: 'Avian & exotic atrium', path: '/worlds/feather-paradise', accent: '#1F6B88' },
    ],
  },
  {
    title: 'Clinical & Shop',
    items: [
      { label: 'Interactive Services', subtitle: 'Consultation, vaccines, spa & ICU', path: '/services' },
      { label: 'Book Appointment', subtitle: 'Instant slot confirmation', path: '/booking' },
      { label: 'SS Pet Store', subtitle: 'Curated nutrition & pharmacy', path: '/store' },
      { label: 'PawPass Membership', subtitle: 'Annual preventive care plans', path: '/membership' },
    ],
  },
  {
    title: 'Records & Community',
    items: [
      { label: 'Digital Pet Passport', subtitle: 'Vaccines, QR ID & orders', path: '/passport' },
      { label: 'Community Hub', subtitle: 'Blood bank, lost & found, adoption', path: '/community' },
      { label: 'Knowledge & Emergency', subtitle: 'Encyclopedia & 24×7 triage', path: '/knowledge' },
    ],
  },
];

export const SiteHeader: React.FC = () => {
  const {
    route,
    navigate,
    cartCount,
    setCartOpen,
    menuOpen,
    setMenuOpen,
    liteMode,
    setLiteMode,
  } = useClinic();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen, setMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'py-3 bg-canvas/90 backdrop-blur-md border-b border-ink/10'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-3 group text-left"
            aria-label="SS Pet Clinic Home"
          >
            <BrandCrest className="w-9 h-9 transition-transform duration-300 group-hover:scale-105" />
            <div className="leading-tight">
              <div className="font-display text-lg font-semibold tracking-tight text-ink">
                SS Pet Clinic
              </div>
              <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-ink-muted hidden sm:block">
                by Tavoryn Labs
              </div>
            </div>
          </button>

          {/* Desktop Editorial Nav */}
          <nav
            className="hidden lg:flex items-center gap-1 px-2 py-1.5 rounded-full bg-paper/75 border border-ink/10 shadow-soft"
            aria-label="Primary Navigation"
          >
            {PRIMARY_NAV.map((item) => {
              const isActive =
                item.path === '/worlds/paw-kingdom'
                  ? route.startsWith('/worlds/')
                  : route === item.path;
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => navigate(item.path)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-ink text-canvas'
                      : 'text-ink/75 hover:text-ink hover:bg-surface/80'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative w-10 h-10 rounded-full bg-paper/90 border border-ink/12 flex items-center justify-center text-ink hover:border-ink/40 transition-colors"
              aria-label={`Open cart with ${cartCount} items`}
            >
              <ShoppingBag className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-dog text-white text-[10px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => navigate('/booking')}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink text-canvas text-sm font-semibold hover:bg-dog transition-colors shadow-soft"
            >
              Book Visit
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="w-10 h-10 rounded-full bg-ink text-canvas flex items-center justify-center hover:bg-dog transition-colors"
              aria-label="Open full navigation menu"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Creative Editorial Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-50 bg-ink text-canvas overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Full Site Navigation"
          >
            <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6 min-h-screen flex flex-col justify-between gap-10">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="flex items-center gap-3 text-left"
                >
                  <BrandCrest light className="w-10 h-10" />
                  <div>
                    <div className="font-display text-xl font-semibold">SS Pet Clinic</div>
                    <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-canvas/60">
                      Interactive Sanctuary · India
                    </div>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="w-11 h-11 rounded-full bg-canvas/10 hover:bg-canvas/20 flex items-center justify-center transition-colors"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 py-4">
                {MENU_GROUPS.map((group, gi) => (
                  <motion.div
                    key={group.title}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 * gi }}
                  >
                    <p className="text-xs font-mono uppercase tracking-[0.22em] text-gold mb-5">
                      0{gi + 1} · {group.title}
                    </p>
                    <ul className="space-y-4">
                      {group.items.map((item) => (
                        <li key={item.path}>
                          <button
                            type="button"
                            onClick={() => navigate(item.path)}
                            className="group flex items-start gap-3 text-left w-full py-1"
                          >
                            <span
                              className="w-2 h-2 rounded-full mt-3 shrink-0 transition-transform group-hover:scale-150"
                              style={{ backgroundColor: item.accent || '#C9973B' }}
                            />
                            <div>
                              <div className="font-display text-2xl sm:text-3xl font-normal group-hover:text-gold transition-colors">
                                {item.label}
                              </div>
                              <div className="text-sm text-canvas/60">{item.subtitle}</div>
                            </div>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-canvas/15 text-sm text-canvas/75">
                <div className="flex flex-wrap items-center gap-6">
                  <a
                    href={`tel:${CLINIC_INFO.emergencyPhone}`}
                    className="inline-flex items-center gap-2 text-emergency-soft hover:text-white font-medium"
                  >
                    <Phone className="w-4 h-4 text-[#E06A5E]" />
                    24×7 Emergency: {CLINIC_INFO.emergencyPhone}
                  </a>
                  <span>{CLINIC_INFO.hours}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setLiteMode(!liteMode)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-canvas/20 hover:bg-canvas/10 text-xs font-mono uppercase tracking-wider self-start sm:self-auto"
                >
                  <Zap className="w-3.5 h-3.5 text-gold" />
                  3D Mode: {liteMode ? 'Lite (Illustrations)' : 'Full Interactive'}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
