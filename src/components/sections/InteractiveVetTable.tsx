import React, { Suspense, lazy, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Clock,
  Crosshair,
  HeartPulse,
  ShieldPlus,
  Sparkles,
  Stethoscope,
  Utensils,
} from 'lucide-react';
import { INTERACTIVE_SERVICES } from '../../data/clinicData';
import { InteractiveService } from '../../types';
import { useClinic } from '../../context/ClinicContext';
import { formatINR, usePrefersReducedMotion } from '../../utils/format';
import { WebGLBoundary } from '../three/WebGLBoundary';

const VetTableCanvas = lazy(() => import('../three/VetTableCanvas'));

const SERVICE_ICONS: Record<InteractiveService['id'], React.ReactNode> = {
  consultation: <Stethoscope className="w-5 h-5" />,
  vaccination: <ShieldPlus className="w-5 h-5" />,
  grooming: <Sparkles className="w-5 h-5" />,
  nutrition: <Utensils className="w-5 h-5" />,
  emergency: <HeartPulse className="w-5 h-5" />,
};

export const InteractiveVetTable: React.FC = () => {
  const { navigate, liteMode, webglSupported } = useClinic();
  const reducedMotion = usePrefersReducedMotion();
  const [selectedId, setSelectedId] = useState<InteractiveService['id']>('consultation');

  const activeService =
    INTERACTIVE_SERVICES.find((s) => s.id === selectedId) ?? INTERACTIVE_SERVICES[0];

  const show3D = webglSupported && !liteMode;

  const fallbackView = (
    <div className="h-full w-full flex flex-col items-center justify-center p-8 bg-surface/60 rounded-3xl border border-ink/10">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 w-full max-w-lg">
        {INTERACTIVE_SERVICES.map((svc) => (
          <button
            key={svc.id}
            type="button"
            onClick={() => setSelectedId(svc.id)}
            className={`p-5 rounded-2xl border text-left transition-all ${
              selectedId === svc.id
                ? 'bg-ink text-canvas border-ink shadow-md'
                : 'bg-paper text-ink border-ink/10 hover:border-ink/35'
            }`}
          >
            <div className="mb-2" style={{ color: selectedId === svc.id ? '#C9973B' : svc.accentHex }}>
              {SERVICE_ICONS[svc.id]}
            </div>
            <div className="text-xs font-mono uppercase tracking-wider opacity-70">{svc.objectName}</div>
            <div className="font-semibold text-sm mt-0.5">{svc.title}</div>
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Left: Interactive 3D Table Stage */}
      <div className="lg:col-span-7 flex flex-col gap-4">
        <div className="relative h-[380px] sm:h-[440px] w-full rounded-[2rem] bg-surface/75 border border-ink/10 overflow-hidden shadow-soft">
          <div className="absolute top-4 left-5 z-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-paper/90 border border-ink/10 text-[11px] font-mono uppercase tracking-wider text-ink-muted">
            <Crosshair className="w-3.5 h-3.5 text-dog" />
            Click any 3D object to inspect
          </div>

          {show3D ? (
            <WebGLBoundary fallback={fallbackView}>
              <Suspense fallback={fallbackView}>
                <VetTableCanvas
                  services={INTERACTIVE_SERVICES}
                  selectedId={selectedId}
                  onSelect={setSelectedId}
                  reducedMotion={reducedMotion}
                />
              </Suspense>
            </WebGLBoundary>
          ) : (
            fallbackView
          )}
        </div>

        {/* Accessible Quick-Select Row (mirrors 3D objects) */}
        <div className="flex flex-wrap gap-2">
          {INTERACTIVE_SERVICES.map((svc) => {
            const active = svc.id === selectedId;
            return (
              <button
                key={svc.id}
                type="button"
                onClick={() => setSelectedId(svc.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                  active
                    ? 'bg-ink text-canvas border-ink'
                    : 'bg-paper text-ink border-ink/12 hover:border-ink/40'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: active ? '#C9973B' : svc.accentHex }}
                />
                {svc.objectName} · {svc.title.split(' ')[0]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Service Detail Card */}
      <div className="lg:col-span-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeService.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24 }}
            className="h-full p-7 sm:p-9 rounded-[2rem] bg-paper border border-ink/10 shadow-editorial flex flex-col justify-between gap-6"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-white"
                  style={{ backgroundColor: activeService.accentHex }}
                >
                  {SERVICE_ICONS[activeService.id]}
                </div>
                <div className="text-right">
                  <div className="font-mono text-2xl font-semibold text-ink">
                    {formatINR(activeService.price)}
                  </div>
                  <div className="inline-flex items-center gap-1 text-xs text-ink-muted">
                    <Clock className="w-3 h-3" />
                    {activeService.duration}
                  </div>
                </div>
              </div>

              <p
                className="text-xs font-mono uppercase tracking-[0.2em] mb-2"
                style={{ color: activeService.accentHex }}
              >
                {activeService.objectName} · {activeService.speciesNote}
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-normal text-ink leading-tight">
                {activeService.title}
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed mt-3">
                {activeService.description}
              </p>

              <ul className="mt-6 space-y-2.5">
                {activeService.includes.map((inc) => (
                  <li key={inc} className="flex items-start gap-2.5 text-sm text-ink/90">
                    <span
                      className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-white"
                      style={{ backgroundColor: activeService.accentHex }}
                    >
                      <Check className="w-3 h-3" />
                    </span>
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-ink/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-ink-muted">
                  Lead Specialist
                </div>
                <div className="font-semibold text-sm text-ink">{activeService.specialist}</div>
              </div>
              <button
                type="button"
                onClick={() =>
                  navigate('/booking', {
                    prefill: { serviceId: activeService.id, doctorName: activeService.specialist },
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-white text-sm font-semibold hover:opacity-90 transition-opacity"
                style={{ backgroundColor: activeService.accentHex }}
              >
                Book Service
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
