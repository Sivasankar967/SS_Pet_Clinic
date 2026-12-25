import React, { Suspense, lazy, useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { ANIMAL_WORLDS } from '../data/clinicData';
import { WorldSlug } from '../types';
import { useClinic } from '../context/ClinicContext';
import { formatINR, usePrefersReducedMotion } from '../utils/format';
import { SpeciesIllustration } from '../components/illustrations/AnimalArtwork';
import { WebGLBoundary } from '../components/three/WebGLBoundary';

const WorldBiomeCanvas = lazy(() => import('../components/three/WorldBiomeCanvas'));

export const AnimalWorldPage: React.FC<{ slug: WorldSlug }> = ({ slug }) => {
  const { navigate, liteMode, webglSupported } = useClinic();
  const reducedMotion = usePrefersReducedMotion();
  const world = ANIMAL_WORLDS.find((w) => w.slug === slug) ?? ANIMAL_WORLDS[0];
  const [action, setAction] = useState(world.actions[0].id);

  useEffect(() => {
    setAction(world.actions[0].id);
  }, [world.slug, world.actions]);

  const show3D = webglSupported && !liteMode;
  const fallback = (
    <div className="w-full h-full flex items-center justify-center p-10">
      <div className="w-72 sm:w-80">
        <SpeciesIllustration species={world.species} />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen pt-28 pb-24" style={{ backgroundColor: world.envBg }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
        {/* World Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          {ANIMAL_WORLDS.map((w) => {
            const active = w.slug === world.slug;
            return (
              <button
                key={w.slug}
                type="button"
                onClick={() => navigate(w.route)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all border ${
                  active
                    ? 'text-white border-transparent shadow-soft'
                    : 'bg-paper/75 text-ink border-ink/12 hover:bg-paper'
                }`}
                style={active ? { backgroundColor: w.accentHex } : undefined}
              >
                {w.name}
              </button>
            );
          })}
        </div>

        {/* Interactive 3D World Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-[0.2em] text-white"
              style={{ backgroundColor: world.accentHex }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              {world.name} · Interactive Biome
            </div>
            <h1 className="font-display text-5xl sm:text-6xl font-normal leading-[1.03] text-ink">
              {world.tagline}
            </h1>
            <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
              {world.subtitle}
            </p>
            <p className="text-sm text-ink/80 leading-relaxed">{world.description}</p>

            {/* Companion Action Buttons */}
            <div className="pt-2">
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-ink-muted mb-2.5">
                Interact with {world.companionName} ({world.companionBreed})
              </p>
              <div className="flex flex-wrap gap-2">
                {world.actions.map((act) => {
                  const active = action === act.id;
                  return (
                    <button
                      key={act.id}
                      type="button"
                      onClick={() => setAction(act.id)}
                      className={`px-4 py-2.5 rounded-2xl border text-left transition-all ${
                        active
                          ? 'bg-ink text-canvas border-ink shadow-soft'
                          : 'bg-paper/85 text-ink border-ink/12 hover:border-ink/40'
                      }`}
                    >
                      <div className="text-xs font-semibold">{act.label}</div>
                      <div className={`text-[10px] ${active ? 'text-canvas/70' : 'text-ink-muted'}`}>
                        {act.caption}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-3 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  navigate('/booking', {
                    prefill: { species: world.species, doctorName: world.leadVet },
                  })
                }
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-soft"
                style={{ backgroundColor: world.accentHex }}
              >
                Book {world.name} Visit
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/store')}
                className="px-6 py-3.5 rounded-full bg-paper text-ink border border-ink/15 text-sm font-semibold hover:border-ink/40"
              >
                Shop Species Essentials
              </button>
            </div>
          </div>

          {/* 3D Interactive Stage */}
          <div className="lg:col-span-6">
            <div className="relative h-[400px] sm:h-[490px] w-full rounded-[2.4rem] bg-paper/65 border border-ink/10 overflow-hidden shadow-editorial">
              <div className="absolute top-4 right-5 z-10 px-3 py-1 rounded-full bg-paper/90 border border-ink/10 text-[10px] font-mono uppercase tracking-wider text-ink-muted pointer-events-none">
                {show3D ? 'Drag to rotate · Move cursor' : 'Illustrated Mode'}
              </div>
              {show3D ? (
                <WebGLBoundary fallback={fallback}>
                  <Suspense fallback={fallback}>
                    <WorldBiomeCanvas
                      species={world.species}
                      action={action}
                      accentHex={world.accentHex}
                      reducedMotion={reducedMotion}
                    />
                  </Suspense>
                </WebGLBoundary>
              ) : (
                fallback
              )}
            </div>
          </div>
        </div>

        {/* Services & Checklist Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-3xl sm:text-4xl text-ink">
              Signature {world.name} Protocols
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {world.services.map((svc) => (
                <div
                  key={svc.title}
                  className="p-6 rounded-3xl bg-paper border border-ink/10 flex flex-col justify-between gap-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-xl font-semibold" style={{ color: world.accentHex }}>
                        {formatINR(svc.price)}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-ink-muted">
                        <Clock className="w-3 h-3" />
                        {svc.duration}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-normal text-ink leading-snug">
                      {svc.title}
                    </h3>
                    <p className="text-xs text-ink-muted leading-relaxed mt-2">{svc.summary}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      navigate('/booking', {
                        prefill: { species: world.species, doctorName: world.leadVet },
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline"
                    style={{ color: world.accentHex }}
                  >
                    Reserve Slot
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 rounded-3xl bg-paper border border-ink/10 space-y-4">
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-ink-muted">
                Lead Veterinarian
              </div>
              <div className="font-display text-3xl text-ink">{world.leadVet}</div>
              <p className="text-sm text-ink-muted">{world.leadVetRole}</p>
            </div>

            <div className="p-7 rounded-3xl bg-paper border border-ink/10 space-y-4">
              <div className="text-xs font-mono uppercase tracking-[0.2em]" style={{ color: world.accentHex }}>
                India Care Checklist
              </div>
              <ul className="space-y-3">
                {world.checklists.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink/90">
                    <CheckCircle2
                      className="w-4 h-4 shrink-0 mt-0.5"
                      style={{ color: world.accentHex }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-7 rounded-3xl bg-paper border border-ink/10">
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-ink-muted mb-3">
                Commonly Cared Breeds
              </div>
              <div className="flex flex-wrap gap-2">
                {world.popularBreeds.map((b) => (
                  <span
                    key={b}
                    className="px-3 py-1.5 rounded-full bg-surface text-xs font-medium text-ink"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
