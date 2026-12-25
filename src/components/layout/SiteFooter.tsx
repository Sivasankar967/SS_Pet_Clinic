import React from 'react';
import { ArrowUpRight, Phone, MapPin, Zap } from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';
import { CLINIC_INFO } from '../../data/clinicData';
import { BrandCrest } from '../illustrations/AnimalArtwork';
import { RoutePath } from '../../types';

export const SiteFooter: React.FC = () => {
  const { navigate, liteMode, setLiteMode } = useClinic();

  const link = (label: string, path: RoutePath) => (
    <button
      type="button"
      onClick={() => navigate(path)}
      className="text-canvas/70 hover:text-gold transition-colors text-left text-sm"
    >
      {label}
    </button>
  );

  return (
    <footer className="bg-ink text-canvas pt-20 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-canvas/15">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <BrandCrest light className="w-10 h-10" />
              <div>
                <div className="font-display text-2xl font-medium">SS Pet Clinic</div>
                <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-canvas/55">
                  Crafted by {CLINIC_INFO.agency}
                </div>
              </div>
            </div>
            <p className="text-canvas/70 text-sm leading-relaxed max-w-sm">
              Every Paw. Every Feather. Every Life. Matters. An architectural, fear-free veterinary sanctuary built for Indian dogs, cats, and birds.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => navigate('/booking')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-dog text-white text-sm font-semibold hover:bg-gold hover:text-ink transition-colors"
              >
                Book Appointment
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setLiteMode(!liteMode)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-canvas/20 text-xs font-mono uppercase tracking-wider text-canvas/80 hover:bg-canvas/10 transition-colors"
              >
                <Zap className="w-3.5 h-3.5 text-gold" />
                {liteMode ? 'Enable 3D' : 'Lite Mode'}
              </button>
            </div>
          </div>

          {/* Worlds */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-[0.18em] text-gold mb-4">
              Animal Worlds
            </h4>
            <div className="flex flex-col gap-2.5">
              {link('Paw Kingdom (Dogs)', '/worlds/paw-kingdom')}
              {link('Whisker Garden (Cats)', '/worlds/whisker-garden')}
              {link('Feather Paradise (Birds)', '/worlds/feather-paradise')}
              {link('Interactive Services', '/services')}
            </div>
          </div>

          {/* Platform */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-[0.18em] text-gold mb-4">
              Ecosystem
            </h4>
            <div className="flex flex-col gap-2.5">
              {link('SS Pet Store', '/store')}
              {link('PawPass Membership', '/membership')}
              {link('Digital Pet Passport', '/passport')}
              {link('Blood Bank & Adoption', '/community')}
              {link('Pet Encyclopedia', '/knowledge')}
            </div>
          </div>

          {/* Sanctuary Contact */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-[0.18em] text-gold">
              Flagship Sanctuary
            </h4>
            <div className="flex items-start gap-3 text-sm text-canvas/75">
              <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <span>{CLINIC_INFO.address}</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-canvas/75">
              <Phone className="w-4 h-4 text-[#E06A5E] shrink-0" />
              <span>
                24×7 Emergency:{' '}
                <a
                  href={`tel:${CLINIC_INFO.emergencyPhone}`}
                  className="text-white font-semibold hover:text-gold"
                >
                  {CLINIC_INFO.emergencyPhone}
                </a>
              </span>
            </div>
            <p className="text-xs text-canvas/55 leading-relaxed">
              {CLINIC_INFO.hours} · Also serving pet parents in {CLINIC_INFO.cities.join(', ')}.
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-canvas/55">
          <p>© {new Date().getFullYear()} SS Pet Clinic. All rights reserved.</p>
          <p className="font-mono tracking-wide">
            Designed & Engineered by <span className="text-canvas/85">TAVORYN LABS</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
