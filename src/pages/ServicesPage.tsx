import React from 'react';
import { ArrowUpRight, Clock, ShieldCheck } from 'lucide-react';
import { InteractiveVetTable } from '../components/sections/InteractiveVetTable';
import { INTERACTIVE_SERVICES, VET_DOCTORS } from '../data/clinicData';
import { useClinic } from '../context/ClinicContext';
import { formatINR } from '../utils/format';

export const ServicesPage: React.FC = () => {
  const { navigate } = useClinic();

  return (
    <div className="min-h-screen pt-32 pb-24 bg-canvas">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-20">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-dog">
            Clinical Services & Pricing
          </p>
          <h1 className="font-display text-5xl sm:text-6xl font-normal text-ink leading-[1.04]">
            Transparent care, guided by <span className="italic text-cat">playful clarity.</span>
          </h1>
          <p className="text-ink-muted text-base sm:text-lg leading-relaxed">
            Every diagnostic, vaccination, spa ritual, and nutrition plan is quoted upfront in INR—zero surprise bills, synced straight into your Digital Pet Passport.
          </p>
        </div>

        {/* Interactive 3D Examination Stage */}
        <InteractiveVetTable />

        {/* Full Clinical Matrix */}
        <div className="space-y-6">
          <h2 className="font-display text-3xl sm:text-4xl text-ink">All Core Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INTERACTIVE_SERVICES.map((svc) => (
              <div
                key={svc.id}
                className="p-7 rounded-3xl bg-paper border border-ink/10 flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider text-white"
                      style={{ backgroundColor: svc.accentHex }}
                    >
                      {svc.objectName}
                    </span>
                    <span className="font-mono text-xl font-semibold">{formatINR(svc.price)}</span>
                  </div>
                  <h3 className="font-display text-2xl font-normal text-ink">{svc.title}</h3>
                  <p className="text-sm text-ink-muted mt-2 leading-relaxed">{svc.tagline}</p>
                  <div className="inline-flex items-center gap-1.5 text-xs text-ink-muted mt-4">
                    <Clock className="w-3.5 h-3.5" />
                    {svc.duration} · {svc.speciesNote}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    navigate('/booking', {
                      prefill: { serviceId: svc.id, doctorName: svc.specialist },
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 py-3 rounded-full bg-ink text-canvas text-xs font-semibold hover:bg-dog transition-colors"
                >
                  Book Now
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Specialists Roster */}
        <div className="space-y-6 pt-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.22em] text-bird mb-2">
                Our Veterinarians
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-ink">
                Species-dedicated clinicians.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-xs text-ink-muted">
              <ShieldCheck className="w-4 h-4 text-cat" />
              VCI Registered · Fear-Free Certified
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VET_DOCTORS.map((doc) => (
              <div
                key={doc.id}
                className="p-6 rounded-3xl bg-paper border border-ink/10 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div
                    className="w-14 h-14 rounded-2xl text-white font-display text-xl flex items-center justify-center"
                    style={{ backgroundColor: doc.accentHex }}
                  >
                    {doc.initials}
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-normal text-ink">{doc.name}</h3>
                    <p className="text-xs font-medium mt-0.5" style={{ color: doc.accentHex }}>
                      {doc.role}
                    </p>
                  </div>
                  <div className="text-xs text-ink-muted space-y-1">
                    <p>{doc.experience}</p>
                    <p>{doc.languages}</p>
                    <p>{doc.clinic}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    navigate('/booking', {
                      prefill: {
                        doctorName: doc.name,
                        species: doc.specialty === 'all' ? 'dog' : doc.specialty,
                      },
                    })
                  }
                  className="text-xs font-semibold text-ink hover:text-dog text-left inline-flex items-center gap-1"
                >
                  Book with {doc.name.split(' ')[1]}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
