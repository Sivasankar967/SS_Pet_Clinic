import React, { useState } from 'react';
import { Check, CheckCircle2, Sparkles } from 'lucide-react';
import { MEMBERSHIP_TIERS } from '../data/clinicData';
import { useClinic } from '../context/ClinicContext';
import { formatINR } from '../utils/format';

export const MembershipPage: React.FC = () => {
  const { activeMembership, activateMembership, navigate } = useClinic();
  const [billing, setBilling] = useState<'monthly' | 'annual'>('annual');
  const [visitsPerYear, setVisitsPerYear] = useState(5);
  const [groomPerYear, setGroomPerYear] = useState(4);

  const estimatedSpend = visitsPerYear * 600 + groomPerYear * 1200 + 2100; // visits + spa + vaccines
  const signatureAnnualTotal = 1199 * 12;
  const estNetSavings = Math.max(0, estimatedSpend - signatureAnnualTotal + 2400);

  return (
    <div className="min-h-screen pt-32 pb-24 bg-canvas">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-gold">
              PawPass Wellness Membership
            </p>
            <h1 className="font-display text-5xl sm:text-6xl font-normal text-ink leading-[1.04]">
              Continuous care, zero <span className="italic text-cat">clinic hesitation.</span>
            </h1>
            <p className="text-ink-muted">
              Switch routine checkups, vaccines, grooming & blood screening into calm predictable monthly care for your entire pet family.
            </p>
          </div>

          <div className="inline-flex p-1.5 rounded-full bg-paper border border-ink/12 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setBilling('monthly')}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-colors ${
                billing === 'monthly' ? 'bg-ink text-canvas' : 'text-ink-muted hover:text-ink'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBilling('annual')}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-colors ${
                billing === 'annual' ? 'bg-ink text-canvas' : 'text-ink-muted hover:text-ink'
              }`}
            >
              Annual · Save 20%
            </button>
          </div>
        </div>

        {/* Active Membership Banner */}
        {activeMembership && (
          <div className="p-6 rounded-3xl bg-cat-soft border border-cat/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-cat" />
              <div>
                <div className="font-semibold text-sm text-ink">
                  Active Plan: PawPass {activeMembership.tierName} ({activeMembership.billing})
                </div>
                <div className="text-xs text-ink-muted">
                  Activated on {activeMembership.startedAt} · Linked to your Digital Pet Passport
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('/passport')}
              className="px-5 py-2 rounded-full bg-cat text-white text-xs font-semibold self-start sm:self-auto"
            >
              View Passport Benefits
            </button>
          </div>
        )}

        {/* Tiers */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {MEMBERSHIP_TIERS.map((tier) => {
            const price = billing === 'annual' ? tier.annualPrice : tier.monthlyPrice;
            const isActive = activeMembership?.tierId === tier.id;
            return (
              <div
                key={tier.id}
                className={`p-8 rounded-[2.2rem] border flex flex-col justify-between gap-8 ${
                  tier.popular
                    ? 'bg-ink text-canvas border-ink shadow-editorial'
                    : 'bg-paper text-ink border-ink/10'
                }`}
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-xs font-mono uppercase tracking-[0.2em]"
                      style={{ color: tier.popular ? '#C9973B' : tier.accentHex }}
                    >
                      {tier.petLimit}
                    </span>
                    {tier.popular && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gold text-ink text-[10px] font-mono uppercase font-semibold">
                        <Sparkles className="w-3 h-3" />
                        Most Loved
                      </span>
                    )}
                  </div>

                  <div>
                    <h2 className="font-display text-4xl font-normal">{tier.name}</h2>
                    <p
                      className={`text-sm mt-2 ${
                        tier.popular ? 'text-canvas/70' : 'text-ink-muted'
                      }`}
                    >
                      {tier.tagline}
                    </p>
                  </div>

                  <div className="flex items-baseline gap-1.5 pt-2">
                    <span className="font-mono text-4xl font-semibold">{formatINR(price)}</span>
                    <span className={`text-xs ${tier.popular ? 'text-canvas/60' : 'text-ink-muted'}`}>
                      / month
                    </span>
                  </div>

                  <ul className="space-y-3 pt-2">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{ color: tier.popular ? '#C9973B' : tier.accentHex }}
                        />
                        <span className={tier.popular ? 'text-canvas/90' : 'text-ink/90'}>
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <div
                    className={`text-xs font-mono ${
                      tier.popular ? 'text-canvas/65' : 'text-ink-muted'
                    }`}
                  >
                    Avg. savings: {formatINR(tier.annualSavingsEst)}/yr
                  </div>
                  <button
                    type="button"
                    onClick={() => activateMembership(tier.id, tier.name, billing)}
                    className={`w-full py-3.5 rounded-full text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-cat text-white'
                        : tier.popular
                        ? 'bg-gold text-ink hover:bg-canvas'
                        : 'bg-ink text-canvas hover:bg-dog'
                    }`}
                  >
                    {isActive ? 'Plan Active' : `Activate ${tier.name}`}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Savings Calculator */}
        <div className="p-8 sm:p-11 rounded-[2.2rem] bg-surface border border-ink/10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-dog mb-2">
                Annual Value Estimator
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-ink">
                Estimate your Signature savings.
              </h2>
            </div>

            <div className="space-y-5">
              <div>
                <div className="flex justify-between text-sm font-medium mb-2">
                  <span>Expected Vet Consultations / Year</span>
                  <span className="font-mono">{visitsPerYear} visits</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={12}
                  value={visitsPerYear}
                  onChange={(e) => setVisitsPerYear(Number(e.target.value))}
                  className="w-full accent-dog"
                />
              </div>
              <div>
                <div className="flex justify-between text-sm font-medium mb-2">
                  <span>Grooming Spa Sessions / Year</span>
                  <span className="font-mono">{groomPerYear} sessions</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={10}
                  value={groomPerYear}
                  onChange={(e) => setGroomPerYear(Number(e.target.value))}
                  className="w-full accent-cat"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 p-7 rounded-3xl bg-paper border border-ink/10 space-y-4 text-center">
            <div className="text-xs font-mono uppercase tracking-wider text-ink-muted">
              Typical Pay-Per-Visit Cost
            </div>
            <div className="font-mono text-2xl text-ink-muted line-through">
              {formatINR(estimatedSpend + 2400)}
            </div>
            <div className="pt-3 border-t border-ink/10">
              <div className="text-xs font-mono uppercase tracking-wider text-cat">
                Estimated Value Gained
              </div>
              <div className="font-display text-5xl text-ink mt-1">
                {formatINR(estNetSavings)}
              </div>
              <p className="text-xs text-ink-muted mt-1">
                Including vaccines, store discounts & priority slots
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
