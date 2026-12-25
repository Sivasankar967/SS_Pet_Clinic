import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import { CLINIC_INFO, INTERACTIVE_SERVICES, VET_DOCTORS } from '../data/clinicData';
import { useClinic } from '../context/ClinicContext';
import { AppointmentRecord, Species } from '../types';
import { formatINR } from '../utils/format';

const TIME_SLOTS = [
  '08:30 AM',
  '09:30 AM',
  '10:30 AM',
  '11:45 AM',
  '02:30 PM',
  '04:00 PM',
  '05:30 PM',
  '07:00 PM',
  '08:30 PM',
];

export const BookingPage: React.FC = () => {
  const { bookingPrefill, clearBookingPrefill, addAppointment, pets, navigate } = useClinic();

  const [step, setStep] = useState(1);
  const [species, setSpecies] = useState<Species>(bookingPrefill?.species ?? 'dog');
  const [petName, setPetName] = useState(bookingPrefill?.petName ?? '');
  const [serviceId, setServiceId] = useState(bookingPrefill?.serviceId ?? 'consultation');
  const [doctorName, setDoctorName] = useState(bookingPrefill?.doctorName ?? VET_DOCTORS[0].name);
  const [date, setDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState('10:30 AM');
  const [city, setCity] = useState('Chennai');
  const [ownerName, setOwnerName] = useState('');
  const [phone, setPhone] = useState('+91 ');
  const [notes, setNotes] = useState('');
  const [whatsappUpdates, setWhatsappUpdates] = useState(true);
  const [confirmed, setConfirmed] = useState<AppointmentRecord | null>(null);

  useEffect(() => {
    if (bookingPrefill) {
      if (bookingPrefill.species) setSpecies(bookingPrefill.species);
      if (bookingPrefill.serviceId) setServiceId(bookingPrefill.serviceId);
      if (bookingPrefill.doctorName) setDoctorName(bookingPrefill.doctorName);
      if (bookingPrefill.petName) setPetName(bookingPrefill.petName);
      clearBookingPrefill();
    }
  }, [bookingPrefill, clearBookingPrefill]);

  const service = INTERACTIVE_SERVICES.find((s) => s.id === serviceId) ?? INTERACTIVE_SERVICES[0];

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const record = addAppointment({
      petName: petName.trim() || 'Companion',
      species,
      serviceId: service.id,
      serviceTitle: service.title,
      doctorName,
      date,
      timeSlot,
      ownerName: ownerName.trim() || 'Pet Parent',
      phone: phone.trim(),
      city,
      notes,
      whatsappUpdates,
      fee: service.price,
    });
    setConfirmed(record);
  };

  if (confirmed) {
    return (
      <div className="min-h-screen pt-32 pb-24 bg-canvas">
        <div className="max-w-2xl mx-auto px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="printable-area p-8 sm:p-11 rounded-[2.4rem] bg-paper border border-ink/12 shadow-editorial space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-cat-soft text-cat flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-cat">
                  Booking Confirmed
                </p>
                <h1 className="font-display text-3xl sm:text-4xl text-ink">
                  We can’t wait to welcome {confirmed.petName}!
                </h1>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-canvas border border-ink/10 grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-[11px] font-mono uppercase text-ink-muted">Booking ID</div>
                <div className="font-mono font-semibold text-dog text-base">{confirmed.id}</div>
              </div>
              <div>
                <div className="text-[11px] font-mono uppercase text-ink-muted">Estimated Fee</div>
                <div className="font-mono font-semibold text-ink text-base">
                  {formatINR(confirmed.fee)}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-mono uppercase text-ink-muted">Service</div>
                <div className="font-semibold">{confirmed.serviceTitle}</div>
              </div>
              <div>
                <div className="text-[11px] font-mono uppercase text-ink-muted">Doctor</div>
                <div className="font-semibold">{confirmed.doctorName}</div>
              </div>
              <div>
                <div className="text-[11px] font-mono uppercase text-ink-muted">Date & Time</div>
                <div className="font-semibold">
                  {confirmed.date} · {confirmed.timeSlot}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-mono uppercase text-ink-muted">Location</div>
                <div className="font-semibold">{confirmed.city} Sanctuary</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('/passport')}
                className="px-6 py-3 rounded-full bg-ink text-canvas text-sm font-semibold hover:bg-dog transition-colors"
              >
                View in Passport Dashboard
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-ink/20 text-sm font-semibold hover:border-ink"
              >
                <Printer className="w-4 h-4" />
                Print Ticket
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmed(null);
                  setStep(1);
                }}
                className="px-5 py-3 rounded-full text-sm font-semibold text-ink-muted hover:text-ink"
              >
                Book Another
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-24 bg-canvas">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-10 space-y-3">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-dog">
            Instant Appointment Wizard
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-normal text-ink">
            Book a <span className="italic text-cat">fear-free</span> visit.
          </h1>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
          {['1. Companion', '2. Service & Vet', '3. Date & Slot', '4. Confirm'].map((label, i) => {
            const idx = i + 1;
            const active = step === idx;
            const done = step > idx;
            return (
              <button
                key={label}
                type="button"
                onClick={() => setStep(idx)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap border transition-all ${
                  active
                    ? 'bg-ink text-canvas border-ink'
                    : done
                    ? 'bg-cat-soft text-cat border-cat/20'
                    : 'bg-paper text-ink-muted border-ink/10'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleConfirm}
            className="lg:col-span-8 p-7 sm:p-9 rounded-[2rem] bg-paper border border-ink/10 shadow-soft"
          >
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="s1"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  className="space-y-6"
                >
                  <h2 className="font-display text-3xl text-ink">Who are we caring for?</h2>
                  <div className="grid grid-cols-3 gap-3">
                    {(
                      [
                        { id: 'dog', label: 'Dog', sub: 'Paw Kingdom', color: '#C86135' },
                        { id: 'cat', label: 'Cat', sub: 'Whisker Garden', color: '#3B6655' },
                        { id: 'bird', label: 'Bird', sub: 'Feather Paradise', color: '#1F6B88' },
                      ] as const
                    ).map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSpecies(s.id)}
                        className={`p-5 rounded-2xl border-2 text-left transition-all ${
                          species === s.id
                            ? 'bg-canvas shadow-soft'
                            : 'bg-paper border-ink/10 hover:border-ink/30'
                        }`}
                        style={species === s.id ? { borderColor: s.color } : undefined}
                      >
                        <div className="font-display text-2xl">{s.label}</div>
                        <div className="text-[11px] text-ink-muted mt-0.5">{s.sub}</div>
                      </button>
                    ))}
                  </div>

                  {/* Quick pick from existing Passport */}
                  {pets.length > 0 && (
                    <div>
                      <div className="text-xs font-mono uppercase tracking-wider text-ink-muted mb-2">
                        Quick-fill from Digital Passport
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {pets.map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => {
                              setPetName(p.name);
                              setSpecies(p.species);
                            }}
                            className="px-3.5 py-1.5 rounded-full bg-surface text-xs font-medium hover:bg-ink hover:text-canvas transition-colors"
                          >
                            {p.name} ({p.breed})
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="text-xs font-mono uppercase tracking-wider text-ink-muted block mb-1.5">
                      Pet Name
                    </label>
                    <input
                      type="text"
                      value={petName}
                      onChange={(e) => setPetName(e.target.value)}
                      placeholder="e.g. Babu, Meera, Kavi"
                      className="w-full px-4 py-3 rounded-xl bg-canvas border border-ink/15 text-sm outline-none focus:border-dog"
                    />
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="s2"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  className="space-y-6"
                >
                  <h2 className="font-display text-3xl text-ink">Choose Service & Doctor</h2>
                  <div className="space-y-2.5">
                    {INTERACTIVE_SERVICES.map((svc) => (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => {
                          setServiceId(svc.id);
                          setDoctorName(svc.specialist);
                        }}
                        className={`w-full p-4 rounded-2xl border-2 flex items-center justify-between text-left transition-all ${
                          serviceId === svc.id
                            ? 'bg-canvas border-ink'
                            : 'bg-paper border-ink/10 hover:border-ink/30'
                        }`}
                      >
                        <div>
                          <div className="font-semibold text-sm">{svc.title}</div>
                          <div className="text-xs text-ink-muted">
                            {svc.duration} · {svc.tagline}
                          </div>
                        </div>
                        <span className="font-mono font-semibold text-sm">
                          {formatINR(svc.price)}
                        </span>
                      </button>
                    ))}
                  </div>

                  <div>
                    <label className="text-xs font-mono uppercase tracking-wider text-ink-muted block mb-1.5">
                      Preferred Veterinarian
                    </label>
                    <select
                      value={doctorName}
                      onChange={(e) => setDoctorName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-canvas border border-ink/15 text-sm outline-none focus:border-dog"
                    >
                      {VET_DOCTORS.map((d) => (
                        <option key={d.id} value={d.name}>
                          {d.name} — {d.role}
                        </option>
                      ))}
                    </select>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="s3"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  className="space-y-6"
                >
                  <h2 className="font-display text-3xl text-ink">Select Date & Time</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-mono uppercase tracking-wider text-ink-muted block mb-1.5">
                        Appointment Date
                      </label>
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-canvas border border-ink/15 text-sm outline-none focus:border-dog"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-mono uppercase tracking-wider text-ink-muted block mb-1.5">
                        Clinic City
                      </label>
                      <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-canvas border border-ink/15 text-sm outline-none focus:border-dog"
                      >
                        {CLINIC_INFO.cities.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-mono uppercase tracking-wider text-ink-muted block mb-2">
                      Available Slots
                    </label>
                    <div className="grid grid-cols-3 gap-2.5">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTimeSlot(slot)}
                          className={`py-2.5 rounded-xl text-xs font-mono font-medium border transition-all ${
                            timeSlot === slot
                              ? 'bg-ink text-canvas border-ink'
                              : 'bg-canvas text-ink border-ink/12 hover:border-ink/40'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="s4"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  className="space-y-5"
                >
                  <h2 className="font-display text-3xl text-ink">Pet Parent Details</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-mono uppercase tracking-wider text-ink-muted block mb-1.5">
                        Your Name
                      </label>
                      <input
                        required
                        type="text"
                        value={ownerName}
                        onChange={(e) => setOwnerName(e.target.value)}
                        placeholder="e.g. Priya Venkatesh"
                        className="w-full px-4 py-3 rounded-xl bg-canvas border border-ink/15 text-sm outline-none focus:border-dog"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-mono uppercase tracking-wider text-ink-muted block mb-1.5">
                        Mobile / WhatsApp
                      </label>
                      <input
                        required
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98400 00000"
                        className="w-full px-4 py-3 rounded-xl bg-canvas border border-ink/15 text-sm outline-none focus:border-dog"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-mono uppercase tracking-wider text-ink-muted block mb-1.5">
                      Notes for the Vet (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Any symptoms, shyness, favourite treats, or previous records…"
                      className="w-full px-4 py-3 rounded-xl bg-canvas border border-ink/15 text-sm outline-none focus:border-dog"
                    />
                  </div>
                  <label className="flex items-center gap-2.5 text-sm cursor-pointer">
                    <input
                      type="checkbox"
                      checked={whatsappUpdates}
                      onChange={(e) => setWhatsappUpdates(e.target.checked)}
                      className="rounded accent-cat w-4 h-4"
                    />
                    <span>Send calm arrival instructions & reminders on WhatsApp</span>
                  </label>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex items-center justify-between pt-8 mt-8 border-t border-ink/10">
              <button
                type="button"
                disabled={step === 1}
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-ink/15 text-sm font-medium disabled:opacity-30"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>

              {step < 4 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.min(4, s + 1))}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-ink text-canvas text-sm font-semibold hover:bg-dog transition-colors"
                >
                  Continue
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-dog text-white text-sm font-semibold hover:bg-ink transition-colors"
                >
                  Confirm Appointment · {formatINR(service.price)}
                </button>
              )}
            </div>
          </form>

          {/* Live Summary */}
          <aside className="lg:col-span-4 p-7 rounded-[2rem] bg-surface border border-ink/10 space-y-5 sticky top-28">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-ink-muted">
              <Calendar className="w-4 h-4 text-dog" />
              Visit Summary
            </div>
            <div className="space-y-3 text-sm border-b border-ink/10 pb-5">
              <div className="flex justify-between">
                <span className="text-ink-muted">Companion</span>
                <span className="font-semibold capitalize">
                  {petName || 'Unnamed'} ({species})
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-ink-muted">Service</span>
                <span className="font-semibold text-right">{service.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-muted">Veterinarian</span>
                <span className="font-semibold">{doctorName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-muted">Slot</span>
                <span className="font-mono text-xs">{date} · {timeSlot}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-muted">Location</span>
                <span className="font-semibold">{city}</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Pay at Clinic</span>
              <span className="font-mono text-2xl font-semibold text-ink">
                {formatINR(service.price)}
              </span>
            </div>
            <div className="flex items-start gap-2 text-xs text-ink-muted pt-1">
              <ShieldCheck className="w-4 h-4 text-cat shrink-0 mt-0.5" />
              Free rescheduling up to 2 hours before your slot.
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
