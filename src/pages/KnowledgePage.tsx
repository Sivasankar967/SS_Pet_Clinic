import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  BookOpen,
  HeartPulse,
  Phone,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  CLINIC_INFO,
  EMERGENCY_SYMPTOMS,
  EMERGENCY_TOXINS,
  ENCYCLOPEDIA_ENTRIES,
  KNOWLEDGE_ARTICLES,
} from '../data/clinicData';
import { KnowledgeArticle } from '../types';

type Tab = 'encyclopedia' | 'articles' | 'emergency';

export const KnowledgePage: React.FC = () => {
  const [tab, setTab] = useState<Tab>('encyclopedia');
  const [query, setQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState<KnowledgeArticle | null>(null);
  const [checkedSymptoms, setCheckedSymptoms] = useState<string[]>([]);

  const toggleSymptom = (id: string) => {
    setCheckedSymptoms((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const filteredBreeds = ENCYCLOPEDIA_ENTRIES.filter(
    (b) =>
      !query.trim() ||
      b.name.toLowerCase().includes(query.toLowerCase()) ||
      b.species.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="min-h-screen pt-32 pb-24 bg-canvas">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-bird">
            Knowledge, Breeds & 24×7 Triage
          </p>
          <h1 className="font-display text-5xl sm:text-6xl font-normal text-ink leading-[1.04]">
            Wisdom that keeps tails wagging <span className="italic text-cat">longer.</span>
          </h1>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'encyclopedia', label: 'Pet Encyclopedia', icon: <BookOpen className="w-4 h-4" /> },
            { id: 'articles', label: 'Health Knowledge Centre', icon: <Sparkles className="w-4 h-4" /> },
            { id: 'emergency', label: 'Emergency Pet Guide', icon: <HeartPulse className="w-4 h-4" /> },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as Tab)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold border transition-all ${
                tab === t.id
                  ? t.id === 'emergency'
                    ? 'bg-emergency text-white border-emergency'
                    : 'bg-ink text-canvas border-ink'
                  : 'bg-paper text-ink border-ink/12 hover:border-ink/40'
              }`}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>

        {/* ENCYCLOPEDIA */}
        {tab === 'encyclopedia' && (
          <div className="space-y-6">
            <div className="relative max-w-sm">
              <Search className="w-4 h-4 text-ink-muted absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                placeholder="Search Indie, Persian, Cockatiel…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 rounded-full bg-paper border border-ink/15 text-sm outline-none focus:border-dog"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBreeds.map((b) => (
                <div
                  key={b.id}
                  className="p-6 rounded-3xl bg-paper border border-ink/10 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-surface text-[10px] font-mono uppercase tracking-wider capitalize">
                      {b.species} · {b.origin}
                    </span>
                    <span className="text-xs font-mono text-ink-muted">{b.lifespan}</span>
                  </div>
                  <h2 className="font-display text-3xl text-ink">{b.name}</h2>
                  <p className="text-xs text-ink-muted leading-relaxed">{b.summary}</p>
                  <div className="space-y-2 pt-3 border-t border-ink/8 text-xs">
                    <div>
                      <span className="font-semibold">Climate fit:</span> {b.climateFit}
                    </div>
                    <div>
                      <span className="font-semibold">Diet:</span> {b.diet}
                    </div>
                    <div>
                      <span className="font-semibold">Grooming:</span> {b.grooming}
                    </div>
                    <div className="text-dog">
                      <span className="font-semibold">Watch out:</span> {b.commonWatchouts}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ARTICLES */}
        {tab === 'articles' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {KNOWLEDGE_ARTICLES.map((art) => (
              <button
                key={art.id}
                type="button"
                onClick={() => setActiveArticle(art)}
                className="text-left p-7 rounded-3xl bg-paper border border-ink/10 hover:border-ink/35 transition-all space-y-4"
              >
                <div className="flex items-center justify-between text-xs font-mono text-dog uppercase tracking-wider">
                  <span>{art.category}</span>
                  <span className="text-ink-muted">{art.readTime}</span>
                </div>
                <h2 className="font-display text-3xl text-ink leading-tight">{art.title}</h2>
                <p className="text-sm text-ink-muted leading-relaxed">{art.summary}</p>
                <div className="text-xs font-semibold text-ink pt-2">
                  By {art.author} · Read guide →
                </div>
              </button>
            ))}
          </div>
        )}

        {/* EMERGENCY GUIDE */}
        {tab === 'emergency' && (
          <div className="space-y-8">
            <div className="p-7 sm:p-9 rounded-[2rem] bg-emergency text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-white/85">
                  <AlertTriangle className="w-4 h-4" />
                  24×7 Rapid Triage Desk
                </div>
                <h2 className="font-display text-3xl sm:text-4xl">
                  In an emergency, call us while en route.
                </h2>
                <p className="text-sm text-white/85 max-w-xl">
                  Oxygen incubators, toxin antidotes, digital X-ray & verified blood donor matching stand ready day and night.
                </p>
              </div>
              <a
                href={`tel:${CLINIC_INFO.emergencyPhone}`}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-white text-emergency font-mono font-semibold text-base shrink-0 shadow-lg"
              >
                <Phone className="w-5 h-5" />
                {CLINIC_INFO.emergencyPhone}
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 p-7 rounded-3xl bg-paper border border-ink/10 space-y-5">
                <h3 className="font-display text-3xl text-ink">Symptom Triage Checklist</h3>
                <p className="text-xs text-ink-muted">
                  Tap any symptom your companion is showing to reveal calm immediate steps.
                </p>
                <div className="space-y-3">
                  {EMERGENCY_SYMPTOMS.map((sym) => {
                    const checked = checkedSymptoms.includes(sym.id);
                    return (
                      <button
                        key={sym.id}
                        type="button"
                        onClick={() => toggleSymptom(sym.id)}
                        className={`w-full text-left p-4 rounded-2xl border transition-all space-y-2 ${
                          checked
                            ? 'bg-emergency-soft border-emergency/40'
                            : 'bg-canvas border-ink/10 hover:border-ink/30'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <span className="text-sm font-semibold text-ink">{sym.label}</span>
                          <span className="px-2 py-0.5 rounded-full bg-emergency text-white text-[10px] font-mono shrink-0">
                            {sym.level}
                          </span>
                        </div>
                        {checked && (
                          <p className="text-xs text-emergency font-medium leading-relaxed">
                            Action: {sym.action}
                          </p>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-5 p-7 rounded-3xl bg-paper border border-ink/10 space-y-4">
                <h3 className="font-display text-3xl text-ink">Common Indian Household Toxins</h3>
                <ul className="space-y-3">
                  {EMERGENCY_TOXINS.map((tx) => (
                    <li
                      key={tx.name}
                      className="p-3.5 rounded-2xl bg-canvas border border-ink/8 flex items-center justify-between gap-3"
                    >
                      <div>
                        <div className="font-semibold text-sm">{tx.name}</div>
                        <div className="text-[11px] text-ink-muted">{tx.species}</div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-emergency-soft text-emergency text-[10px] font-mono font-semibold">
                        {tx.risk}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActiveArticle(null)} className="absolute inset-0 bg-ink/45 backdrop-blur-sm" />
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 18 }}
              className="relative max-w-2xl w-full max-h-[85vh] overflow-y-auto bg-canvas rounded-[2rem] border border-ink/15 p-7 sm:p-10 shadow-2xl space-y-5"
            >
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-paper border border-ink/10 flex items-center justify-center"
                aria-label="Close article"
              >
                <X className="w-4 h-4" />
              </button>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-dog">
                {activeArticle.category} · {activeArticle.readTime}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-ink leading-tight">
                {activeArticle.title}
              </h2>
              <p className="text-xs text-ink-muted">Written by {activeArticle.author}</p>
              <div className="p-5 rounded-2xl bg-cat-soft space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-wider text-cat">
                  Key Takeaways
                </div>
                <ul className="list-disc pl-5 text-sm text-ink space-y-1">
                  {activeArticle.keyTakeaways.map((k) => (
                    <li key={k}>{k}</li>
                  ))}
                </ul>
              </div>
              <div className="space-y-4 text-sm sm:text-base text-ink/90 leading-relaxed">
                {activeArticle.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </motion.article>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
