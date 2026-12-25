import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Info, AlertTriangle } from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';

export const ToastStack: React.FC = () => {
  const { toasts } = useClinic();
  return (
    <div className="fixed top-20 right-5 z-50 flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-ink text-canvas text-xs font-medium shadow-editorial border border-canvas/10 pointer-events-auto"
          >
            {t.tone === 'alert' ? (
              <AlertTriangle className="w-4 h-4 text-[#E06A5E] shrink-0" />
            ) : t.tone === 'info' ? (
              <Info className="w-4 h-4 text-gold shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-[#6BC49D] shrink-0" />
            )}
            <span>{t.text}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
