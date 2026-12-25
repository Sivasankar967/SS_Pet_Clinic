import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Calendar,
  Package,
  Plus,
  Printer,
  RotateCw,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useClinic } from '../context/ClinicContext';
import { PetProfile, Species } from '../types';
import { QRPassportSVG, SpeciesIllustration } from '../components/illustrations/AnimalArtwork';
import { formatINR } from '../utils/format';

export const PassportPage: React.FC = () => {
  const { pets, addPet, appointments, orders, activeMembership, navigate } = useClinic();
  const [selectedId, setSelectedId] = useState(pets[0]?.id ?? '');
  const [flipped, setFlipped] = useState(false);
  const [showAddPet, setShowAddPet] = useState(false);

  const [newName, setNewName] = useState('');
  const [newSpecies, setNewSpecies] = useState<Species>('dog');
  const [newBreed, setNewBreed] = useState('');
  const [newAge, setNewAge] = useState('1 yr');
  const [newWeight, setNewWeight] = useState('8.5');
  const [newBlood, setNewBlood] = useState('DEA 1.1+');
  const [newCity, setNewCity] = useState('Chennai');

  const pet: PetProfile = pets.find((p) => p.id === selectedId) ?? pets[0];

  const handleAddPet = (e: React.FormEvent) => {
    e.preventDefault();
    const created = addPet({
      name: newName.trim() || 'Companion',
      species: newSpecies,
      breed: newBreed.trim() || 'Indie Companion',
      age: newAge,
      gender: 'Unknown',
      weightKg: parseFloat(newWeight) || 5,
      bloodGroup: newBlood,
      microchipId: `900 182 004 ${Math.floor(100 + Math.random() * 899)} ${Math.floor(100 + Math.random() * 899)}`,
      ownerName: 'Priya Venkatesh',
      ownerPhone: '+91 98401 44210',
      city: newCity,
      allergies: 'None logged',
    });
    setSelectedId(created.id);
    setShowAddPet(false);
    setNewName('');
    setNewBreed('');
  };

  // SVG weight line points
  const weights = pet.weightHistory;
  const minW = Math.min(...weights.map((w) => w.kg)) * 0.94;
  const maxW = Math.max(...weights.map((w) => w.kg)) * 1.06 || 1;
  const chartPoints = weights
    .map((w, i) => {
      const x = weights.length === 1 ? 150 : 24 + (i / (weights.length - 1)) * 252;
      const y = 92 - ((w.kg - minW) / (maxW - minW || 1)) * 68;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div className="min-h-screen pt-32 pb-24 bg-canvas">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-cat">
              Owner Dashboard & Travel Wallet
            </p>
            <h1 className="font-display text-5xl sm:text-6xl font-normal text-ink">
              Digital Pet <span className="italic text-dog">Passport.</span>
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-paper border border-ink/15 text-xs font-semibold hover:border-ink"
            >
              <Printer className="w-3.5 h-3.5" />
              Print Card
            </button>
            <button
              type="button"
              onClick={() => setShowAddPet(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink text-canvas text-xs font-semibold hover:bg-dog transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add New Pet
            </button>
          </div>
        </div>

        {/* Pet Selector Pills */}
        <div className="flex flex-wrap gap-2">
          {pets.map((p) => {
            const active = p.id === pet.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setSelectedId(p.id);
                  setFlipped(false);
                }}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold border transition-all ${
                  active
                    ? 'bg-ink text-canvas border-ink'
                    : 'bg-paper text-ink border-ink/12 hover:border-ink/40'
                }`}
              >
                {p.name} · {p.breed}
              </button>
            );
          })}
          {activeMembership && (
            <span className="ml-auto px-4 py-2.5 rounded-full bg-gold-soft text-ink text-xs font-mono font-medium">
              PawPass {activeMembership.tierName} Active
            </span>
          )}
        </div>

        {/* Main Grid: Flip ID Card + Health Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive 3D Flip Passport Card */}
          <div className="lg:col-span-5 space-y-3">
            <div
              className="printable-area perspective-1200 cursor-pointer h-[320px] sm:h-[340px]"
              onClick={() => setFlipped(!flipped)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setFlipped(!flipped)}
              aria-label="Flip digital pet passport card"
            >
              <div
                className={`relative w-full h-full preserve-3d transition-transform duration-700 ${
                  flipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* FRONT */}
                <div className="backface-hidden absolute inset-0 rounded-[2rem] bg-ink text-canvas p-7 flex flex-col justify-between shadow-editorial border border-canvas/10">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-[10px] font-mono uppercase tracking-[0.24em] text-gold">
                        Republic of India · SS Pet Clinic
                      </div>
                      <div className="font-display text-2xl mt-0.5">Digital Pet Passport</div>
                    </div>
                    <ShieldCheck className="w-6 h-6 text-[#6BC49D]" />
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-24 h-20 rounded-2xl bg-canvas p-1 shrink-0">
                      <SpeciesIllustration species={pet.species} className="w-full h-full" />
                    </div>
                    <div>
                      <div className="font-display text-3xl leading-none">{pet.name}</div>
                      <div className="text-xs text-canvas/70 mt-1">{pet.breed}</div>
                      <div className="text-[11px] font-mono text-gold mt-1.5">
                        {pet.passportNumber}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3 pt-4 border-t border-canvas/15 text-xs">
                    <div>
                      <div className="text-[10px] font-mono uppercase text-canvas/55">Age</div>
                      <div className="font-semibold">{pet.age}</div>
                    </div>
                    <div>
                      <div className="text-[10px] font-mono uppercase text-canvas/55">Weight</div>
                      <div className="font-semibold">{pet.weightKg} kg</div>
                    </div>
                    <div>
                      <div className="text-[10px] font-mono uppercase text-canvas/55">Blood</div>
                      <div className="font-semibold text-gold">{pet.bloodGroup}</div>
                    </div>
                  </div>
                </div>

                {/* BACK */}
                <div className="backface-hidden rotate-y-180 absolute inset-0 rounded-[2rem] bg-paper text-ink p-7 flex flex-col justify-between shadow-editorial border border-ink/15">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1 text-xs">
                      <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-ink-muted">
                        Verified Microchip
                      </div>
                      <div className="font-mono text-sm font-semibold">{pet.microchipId}</div>
                      <div className="pt-2 text-[10px] font-mono uppercase tracking-[0.2em] text-ink-muted">
                        Parent & Emergency Contact
                      </div>
                      <div className="font-semibold">{pet.ownerName}</div>
                      <div className="font-mono text-ink-muted">{pet.ownerPhone}</div>
                    </div>
                    <QRPassportSVG code={pet.passportNumber} />
                  </div>

                  <div className="p-3.5 rounded-2xl bg-surface text-xs space-y-1">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-dog">
                      Known Allergies / Alerts
                    </div>
                    <div className="font-medium text-ink">{pet.allergies}</div>
                  </div>

                  <div className="text-[11px] text-ink-muted flex justify-between">
                    <span>Registered City: {pet.city}</span>
                    <span className="font-mono text-cat">24×7 Verify OK</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setFlipped(!flipped)}
              className="w-full py-2.5 rounded-full bg-surface text-xs font-semibold inline-flex items-center justify-center gap-2 hover:bg-ink hover:text-canvas transition-colors"
            >
              <RotateCw className="w-3.5 h-3.5" />
              {flipped ? 'Show Front of Passport' : 'Flip for Microchip & QR Code'}
            </button>
          </div>

          {/* Right: Vaccines & Weight Chart */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-3xl bg-paper border border-ink/10 space-y-4">
              <div className="text-xs font-mono uppercase tracking-[0.18em] text-ink-muted">
                Vaccination & Care Log
              </div>
              <ul className="space-y-3">
                {pet.vaccines.map((v) => (
                  <li
                    key={v.name}
                    className="p-3.5 rounded-2xl bg-canvas border border-ink/8 flex items-center justify-between gap-2"
                  >
                    <div>
                      <div className="font-semibold text-sm">{v.name}</div>
                      <div className="text-[11px] text-ink-muted">Next: {v.dueDate}</div>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-mono uppercase font-semibold ${
                        v.status === 'Due Soon'
                          ? 'bg-dog-soft text-dog'
                          : 'bg-cat-soft text-cat'
                      }`}
                    >
                      {v.status}
                    </span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() =>
                  navigate('/booking', {
                    prefill: { species: pet.species, petName: pet.name, serviceId: 'vaccination' },
                  })
                }
                className="w-full py-2.5 rounded-full bg-ink text-canvas text-xs font-semibold hover:bg-dog transition-colors"
              >
                Schedule Booster for {pet.name}
              </button>
            </div>

            <div className="p-6 rounded-3xl bg-paper border border-ink/10 flex flex-col justify-between gap-4">
              <div>
                <div className="text-xs font-mono uppercase tracking-[0.18em] text-ink-muted">
                  Weight Trend (kg)
                </div>
                <div className="font-display text-4xl text-ink mt-1">{pet.weightKg} kg</div>
              </div>

              <svg viewBox="0 0 300 115" className="w-full h-36" aria-label="Weight history chart">
                <line x1="20" y1="95" x2="280" y2="95" stroke="#16241F" strokeOpacity="0.1" />
                <polyline
                  fill="none"
                  stroke="#3B6655"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={chartPoints}
                />
                {weights.map((w, i) => {
                  const x = weights.length === 1 ? 150 : 24 + (i / (weights.length - 1)) * 252;
                  const y = 92 - ((w.kg - minW) / (maxW - minW || 1)) * 68;
                  return (
                    <g key={w.month}>
                      <circle cx={x} cy={y} r="4.5" fill="#C86135" stroke="#FFFFFF" strokeWidth="2" />
                      <text x={x} y="110" textAnchor="middle" fontSize="10" fill="#4E5E57">
                        {w.month}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <p className="text-xs text-ink-muted">
                Steady healthy trajectory logged across clinic visits.
              </p>
            </div>
          </div>
        </div>

        {/* Live Appointments & Store Orders */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="p-7 rounded-3xl bg-paper border border-ink/10 space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-dog" />
                <h2 className="font-display text-2xl">Upcoming Appointments</h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('/booking')}
                className="text-xs font-semibold text-dog hover:underline"
              >
                + Book New
              </button>
            </div>
            <div className="space-y-3">
              {appointments.map((apt) => (
                <div
                  key={apt.id}
                  className="p-4 rounded-2xl bg-canvas border border-ink/8 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <div className="font-semibold text-sm">
                      {apt.petName} — {apt.serviceTitle}
                    </div>
                    <div className="text-xs text-ink-muted">
                      {apt.doctorName} · {apt.date} at {apt.timeSlot}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-[11px] font-semibold text-cat block">
                      {apt.id}
                    </span>
                    <span className="text-xs text-ink-muted">{formatINR(apt.fee)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-7 rounded-3xl bg-paper border border-ink/10 space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5 text-bird" />
                <h2 className="font-display text-2xl">Store Order History</h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('/store')}
                className="text-xs font-semibold text-bird hover:underline"
              >
                Shop Again
              </button>
            </div>
            <div className="space-y-3">
              {orders.map((ord) => (
                <div
                  key={ord.id}
                  className="p-4 rounded-2xl bg-canvas border border-ink/8 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-mono text-xs font-semibold text-ink">{ord.id}</div>
                    <div className="text-xs text-ink-muted">
                      {ord.items.map((it) => `${it.name} ×${it.qty}`).join(', ')}
                    </div>
                    <div className="text-[11px] text-ink-muted mt-0.5">
                      {ord.date} · {ord.city}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-mono text-sm font-semibold">{formatINR(ord.total)}</div>
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-cat-soft text-cat">
                      {ord.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Add Pet Modal */}
      <AnimatePresence>
        {showAddPet && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddPet(false)}
              className="absolute inset-0 bg-ink/45 backdrop-blur-sm"
            />
            <motion.form
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onSubmit={handleAddPet}
              className="relative max-w-md w-full bg-canvas rounded-[2rem] border border-ink/15 p-7 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl">Create Digital Passport</h2>
                <button type="button" onClick={() => setShowAddPet(false)}>
                  <X className="w-4 h-4" />
                </button>
              </div>
              <input
                required
                placeholder="Pet Name"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-paper border border-ink/15 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={newSpecies}
                  onChange={(e) => setNewSpecies(e.target.value as Species)}
                  className="px-4 py-2.5 rounded-xl bg-paper border border-ink/15 text-sm"
                >
                  <option value="dog">Dog</option>
                  <option value="cat">Cat</option>
                  <option value="bird">Bird</option>
                </select>
                <input
                  placeholder="Breed"
                  value={newBreed}
                  onChange={(e) => setNewBreed(e.target.value)}
                  className="px-4 py-2.5 rounded-xl bg-paper border border-ink/15 text-sm"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <input
                  placeholder="Age"
                  value={newAge}
                  onChange={(e) => setNewAge(e.target.value)}
                  className="px-3 py-2.5 rounded-xl bg-paper border border-ink/15 text-sm"
                />
                <input
                  placeholder="Weight kg"
                  value={newWeight}
                  onChange={(e) => setNewWeight(e.target.value)}
                  className="px-3 py-2.5 rounded-xl bg-paper border border-ink/15 text-sm"
                />
                <input
                  placeholder="Blood Grp"
                  value={newBlood}
                  onChange={(e) => setNewBlood(e.target.value)}
                  className="px-3 py-2.5 rounded-xl bg-paper border border-ink/15 text-sm"
                />
              </div>
              <input
                placeholder="City"
                value={newCity}
                onChange={(e) => setNewCity(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-paper border border-ink/15 text-sm"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-full bg-ink text-canvas text-sm font-semibold hover:bg-dog transition-colors"
              >
                Generate Passport
              </button>
            </motion.form>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
