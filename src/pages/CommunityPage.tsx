import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Droplets,
  HeartHandshake,
  MapPin,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import { ADOPTION_PETS, CLINIC_INFO } from '../data/clinicData';
import { useClinic } from '../context/ClinicContext';
import { Species } from '../types';
import { SpeciesIllustration } from '../components/illustrations/AnimalArtwork';

type Tab = 'blood' | 'lost' | 'adopt';

export const CommunityPage: React.FC = () => {
  const { bloodDonors, addBloodDonor, lostFoundPosts, addLostFoundPost, notify } = useClinic();
  const [tab, setTab] = useState<Tab>('blood');
  const [cityFilter, setCityFilter] = useState('All');

  const [donorModal, setDonorModal] = useState(false);
  const [lostModal, setLostModal] = useState(false);
  const [adoptPetName, setAdoptPetName] = useState<string | null>(null);

  // Donor form
  const [dName, setDName] = useState('');
  const [dSpecies, setDSpecies] = useState<Species>('dog');
  const [dBreed, setDBreed] = useState('');
  const [dBlood, setDBlood] = useState('DEA 1.1+');
  const [dCity, setDCity] = useState('Chennai');
  const [dArea, setDArea] = useState('');

  // Lost form
  const [lType, setLType] = useState<'Lost' | 'Found'>('Lost');
  const [lName, setLName] = useState('');
  const [lSpecies, setLSpecies] = useState<Species>('dog');
  const [lBreed, setLBreed] = useState('');
  const [lArea, setLArea] = useState('');
  const [lCity, setLCity] = useState('Chennai');
  const [lSummary, setLSummary] = useState('');

  const filteredDonors = bloodDonors.filter(
    (d) => cityFilter === 'All' || d.city === cityFilter,
  );

  return (
    <div className="min-h-screen pt-32 pb-24 bg-canvas">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-dog">
            Community & Lifesaving Network
          </p>
          <h1 className="font-display text-5xl sm:text-6xl font-normal text-ink leading-[1.04]">
            Together for every <span className="italic text-cat">neighbourhood tail.</span>
          </h1>
          <p className="text-ink-muted">
            Verified blood donors for critical emergencies, real-time lost & found alerts, and vaccinated Indie companions waiting for loving homes.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'blood', label: 'Blood Donation Network', icon: <Droplets className="w-4 h-4" /> },
            { id: 'lost', label: 'Lost & Found Alerts', icon: <Search className="w-4 h-4" /> },
            { id: 'adopt', label: 'Pet Adoption', icon: <HeartHandshake className="w-4 h-4" /> },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as Tab)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold border transition-all ${
                tab === t.id
                  ? 'bg-ink text-canvas border-ink'
                  : 'bg-paper text-ink border-ink/12 hover:border-ink/40'
              }`}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>

        {/* BLOOD DONATION */}
        {tab === 'blood' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {['All', ...CLINIC_INFO.cities].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCityFilter(c)}
                    className={`px-4 py-1.5 rounded-full text-xs font-medium border ${
                      cityFilter === c
                        ? 'bg-emergency text-white border-emergency'
                        : 'bg-paper text-ink border-ink/12'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setDonorModal(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emergency text-white text-xs font-semibold self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" />
                Register a Donor
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredDonors.map((d) => (
                <div
                  key={d.id}
                  className="p-6 rounded-3xl bg-paper border border-ink/10 flex flex-col justify-between gap-5"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-display text-2xl text-ink">{d.petName}</h3>
                      <p className="text-xs text-ink-muted capitalize">
                        {d.breed} · {d.species} · {d.weightKg} kg
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emergency-soft text-emergency font-mono text-xs font-semibold">
                      {d.bloodType}
                    </span>
                  </div>
                  <div className="space-y-1.5 text-xs text-ink-muted">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      {d.area}, {d.city}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5" />
                      {d.contactMasked}
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-ink/8 text-xs">
                    <span className="inline-flex items-center gap-1 text-cat font-medium">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {d.verified ? 'Vet Verified' : 'Pending Screen'}
                    </span>
                    <button
                      type="button"
                      onClick={() => notify(`Emergency blood match request sent for ${d.petName}`, 'alert')}
                      className="font-semibold text-emergency hover:underline"
                    >
                      Request Match
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* LOST & FOUND */}
        {tab === 'lost' && (
          <div className="space-y-6">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setLostModal(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink text-canvas text-xs font-semibold hover:bg-dog transition-colors"
              >
                <Plus className="w-4 h-4" />
                Report Lost or Found Pet
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {lostFoundPosts.map((p) => (
                <div
                  key={p.id}
                  className="p-6 rounded-3xl bg-paper border border-ink/10 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span
                        className={`px-3 py-1 rounded-full text-[11px] font-mono uppercase font-semibold ${
                          p.type === 'Lost'
                            ? 'bg-emergency-soft text-emergency'
                            : 'bg-cat-soft text-cat'
                        }`}
                      >
                        {p.type} Alert
                      </span>
                      <span className="text-[11px] text-ink-muted">{p.date}</span>
                    </div>
                    <h3 className="font-display text-2xl">{p.petName}</h3>
                    <p className="text-xs font-medium text-ink-muted">
                      {p.breed} · {p.area}, {p.city}
                    </p>
                    <p className="text-sm text-ink/85 leading-relaxed">{p.summary}</p>
                  </div>
                  <div className="pt-3 border-t border-ink/8 flex items-center justify-between text-xs">
                    <span className="font-mono">{p.contact}</span>
                    <button
                      type="button"
                      onClick={() => notify(`Shared ${p.petName} alert link to clipboard`, 'info')}
                      className="font-semibold text-dog hover:underline"
                    >
                      Share Alert
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ADOPTION */}
        {tab === 'adopt' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ADOPTION_PETS.map((pet) => (
              <div
                key={pet.id}
                className="p-5 rounded-3xl bg-paper border border-ink/10 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="h-44 mb-4">
                    <SpeciesIllustration species={pet.species} className="w-full h-full" />
                  </div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-2xl">{pet.name}</h3>
                    <span className="text-[11px] font-mono text-ink-muted">{pet.city}</span>
                  </div>
                  <p className="text-xs text-ink-muted mt-0.5">
                    {pet.breed} · {pet.age} · {pet.gender}
                  </p>
                  <p className="text-xs text-ink/85 leading-relaxed mt-3">{pet.story}</p>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {pet.temperament.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-full bg-surface text-[10px] font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setAdoptPetName(pet.name)}
                  className="w-full py-2.5 rounded-full bg-ink text-canvas text-xs font-semibold hover:bg-cat transition-colors"
                >
                  Apply to Meet {pet.name}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Register Donor Modal */}
      <AnimatePresence>
        {donorModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDonorModal(false)} className="absolute inset-0 bg-ink/45 backdrop-blur-sm" />
            <motion.form
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onSubmit={(e) => {
                e.preventDefault();
                addBloodDonor({
                  petName: dName || 'Hero Pet',
                  species: dSpecies,
                  breed: dBreed || 'Indie',
                  bloodType: dBlood,
                  city: dCity,
                  area: dArea || 'Central',
                  weightKg: dSpecies === 'dog' ? 25 : 4.5,
                  lastDonated: 'Eligible Now',
                  contactMasked: '+91 9840• ••000',
                });
                setDonorModal(false);
              }}
              className="relative max-w-md w-full bg-canvas rounded-3xl p-7 border border-ink/15 shadow-2xl space-y-4"
            >
              <div className="flex justify-between items-center">
                <h3 className="font-display text-2xl">Register Blood Donor</h3>
                <button type="button" onClick={() => setDonorModal(false)}><X className="w-4 h-4" /></button>
              </div>
              <input required placeholder="Pet Name" value={dName} onChange={(e) => setDName(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-paper border border-ink/15 text-sm" />
              <div className="grid grid-cols-2 gap-3">
                <select value={dSpecies} onChange={(e) => setDSpecies(e.target.value as Species)} className="px-3 py-2.5 rounded-xl bg-paper border border-ink/15 text-sm">
                  <option value="dog">Dog</option>
                  <option value="cat">Cat</option>
                </select>
                <input placeholder="Blood Type" value={dBlood} onChange={(e) => setDBlood(e.target.value)} className="px-3 py-2.5 rounded-xl bg-paper border border-ink/15 text-sm" />
              </div>
              <input placeholder="Breed" value={dBreed} onChange={(e) => setDBreed(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-paper border border-ink/15 text-sm" />
              <div className="grid grid-cols-2 gap-3">
                <select value={dCity} onChange={(e) => setDCity(e.target.value)} className="px-3 py-2.5 rounded-xl bg-paper border border-ink/15 text-sm">
                  {CLINIC_INFO.cities.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <input placeholder="Area" value={dArea} onChange={(e) => setDArea(e.target.value)} className="px-3 py-2.5 rounded-xl bg-paper border border-ink/15 text-sm" />
              </div>
              <button type="submit" className="w-full py-3 rounded-full bg-emergency text-white text-sm font-semibold">
                Submit for Free Screening
              </button>
            </motion.form>
          </div>
        )}
      </AnimatePresence>

      {/* Lost & Found Modal */}
      <AnimatePresence>
        {lostModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLostModal(false)} className="absolute inset-0 bg-ink/45 backdrop-blur-sm" />
            <motion.form
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onSubmit={(e) => {
                e.preventDefault();
                addLostFoundPost({
                  type: lType,
                  petName: lName || 'Unknown Companion',
                  species: lSpecies,
                  breed: lBreed || 'Indie',
                  area: lArea || 'Nearby',
                  city: lCity,
                  date: 'Just now',
                  summary: lSummary || 'Spotted safely near main avenue.',
                  contact: '+91 98400 72345',
                });
                setLostModal(false);
              }}
              className="relative max-w-md w-full bg-canvas rounded-3xl p-7 border border-ink/15 shadow-2xl space-y-4"
            >
              <div className="flex justify-between items-center">
                <h3 className="font-display text-2xl">Publish Community Alert</h3>
                <button type="button" onClick={() => setLostModal(false)}><X className="w-4 h-4" /></button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <select value={lType} onChange={(e) => setLType(e.target.value as 'Lost' | 'Found')} className="px-3 py-2.5 rounded-xl bg-paper border border-ink/15 text-sm">
                  <option value="Lost">Lost Pet</option>
                  <option value="Found">Found Pet</option>
                </select>
                <select value={lSpecies} onChange={(e) => setLSpecies(e.target.value as Species)} className="px-3 py-2.5 rounded-xl bg-paper border border-ink/15 text-sm">
                  <option value="dog">Dog</option>
                  <option value="cat">Cat</option>
                  <option value="bird">Bird</option>
                </select>
              </div>
              <input required placeholder="Pet Name" value={lName} onChange={(e) => setLName(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-paper border border-ink/15 text-sm" />
              <div className="grid grid-cols-2 gap-3">
                <input placeholder="Breed / Colour" value={lBreed} onChange={(e) => setLBreed(e.target.value)} className="px-3 py-2.5 rounded-xl bg-paper border border-ink/15 text-sm" />
                <select value={lCity} onChange={(e) => setLCity(e.target.value)} className="px-3 py-2.5 rounded-xl bg-paper border border-ink/15 text-sm">
                  {CLINIC_INFO.cities.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <input placeholder="Locality / Street" value={lArea} onChange={(e) => setLArea(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-paper border border-ink/15 text-sm" />
              <textarea rows={2} placeholder="Identifying collar or behaviour notes…" value={lSummary} onChange={(e) => setLSummary(e.target.value)} className="w-full px-4 py-2.5 rounded-xl bg-paper border border-ink/15 text-sm" />
              <button type="submit" className="w-full py-3 rounded-full bg-ink text-canvas text-sm font-semibold">
                Publish Alert
              </button>
            </motion.form>
          </div>
        )}
      </AnimatePresence>

      {/* Adoption Quick Apply */}
      <AnimatePresence>
        {adoptPetName && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setAdoptPetName(null)} className="absolute inset-0 bg-ink/45 backdrop-blur-sm" />
            <motion.form
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onSubmit={(e) => {
                e.preventDefault();
                notify(`Meet-and-greet request sent for ${adoptPetName}! Our adoption counsellor will call shortly.`, 'success');
                setAdoptPetName(null);
              }}
              className="relative max-w-md w-full bg-canvas rounded-3xl p-7 border border-ink/15 shadow-2xl space-y-4"
            >
              <div className="flex justify-between items-center">
                <h3 className="font-display text-2xl">Meet {adoptPetName}</h3>
                <button type="button" onClick={() => setAdoptPetName(null)}><X className="w-4 h-4" /></button>
              </div>
              <input required placeholder="Your Full Name" className="w-full px-4 py-2.5 rounded-xl bg-paper border border-ink/15 text-sm" />
              <input required placeholder="Phone / WhatsApp (+91)" className="w-full px-4 py-2.5 rounded-xl bg-paper border border-ink/15 text-sm" />
              <textarea rows={2} placeholder="Tell us about your home & lifestyle…" className="w-full px-4 py-2.5 rounded-xl bg-paper border border-ink/15 text-sm" />
              <button type="submit" className="w-full py-3 rounded-full bg-cat text-white text-sm font-semibold">
                Request Sanctuary Visit
              </button>
            </motion.form>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
