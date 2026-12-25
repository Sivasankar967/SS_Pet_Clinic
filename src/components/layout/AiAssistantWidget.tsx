import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, MessageCircle, Send, Sparkles, X } from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';
import { CLINIC_INFO } from '../../data/clinicData';
import { RoutePath } from '../../types';

interface Msg {
  id: string;
  from: 'bot' | 'user';
  text: string;
  cta?: { label: string; path: RoutePath };
}

const QUICK_PROMPTS = [
  'Puppy vaccine schedule',
  'Monsoon tick prevention',
  'Emergency symptoms',
  'Cat not drinking water',
  'Bird diet advice',
];

function generateReply(query: string): { text: string; cta?: { label: string; path: RoutePath } } {
  const q = query.toLowerCase();
  if (q.includes('emergency') || q.includes('poison') || q.includes('chocolate') || q.includes('lily') || q.includes('bleed') || q.includes('seizure') || q.includes('breath')) {
    return {
      text: `Please stay calm and call our 24×7 ICU line immediately at ${CLINIC_INFO.emergencyPhone}. Do NOT induce vomiting for suspected toxins. Keep your companion warm, quiet, and bring any packaging photo with you.`,
      cta: { label: 'Open Emergency Guide', path: '/knowledge' },
    };
  }
  if (q.includes('vaccine') || q.includes('shot') || q.includes('rabies') || q.includes('puppy') || q.includes('kitten')) {
    return {
      text: 'Puppies begin their 7-in-1 core series at 6–8 weeks with boosters every 3–4 weeks until week 16. Kittens start Tricat (FVRCP) at 8 weeks and anti-rabies at 12 weeks. Every vaccine batch is stored inside your Digital Pet Passport.',
      cta: { label: 'Book Vaccination (₹950)', path: '/booking' },
    };
  }
  if (q.includes('tick') || q.includes('monsoon') || q.includes('flea') || q.includes('rain')) {
    return {
      text: 'During Indian monsoons, dry paw webs after every walk, use a vet-approved monthly tick shield, and watch for fever or pale gums (early signs of tick fever). Our neem-oat hydro spa keeps skin calm between spot-ons.',
      cta: { label: 'View Paw Kingdom', path: '/worlds/paw-kingdom' },
    };
  }
  if (q.includes('cat') || q.includes('water') || q.includes('kidney') || q.includes('purr')) {
    return {
      text: 'Indoor cats naturally have a low thirst drive. Try placing a wide ceramic water fountain away from the food bowl and litter box, and add a spoonful of warm water to wet food daily.',
      cta: { label: 'Explore Whisker Garden', path: '/worlds/whisker-garden' },
    };
  }
  if (q.includes('bird') || q.includes('parakeet') || q.includes('cockatiel') || q.includes('seed') || q.includes('feather')) {
    return {
      text: 'Pure sunflower seed diets can strain your bird’s liver. Aim for ~60% cold-pressed pellets, 25% fresh Indian veggie chop (carrot, methi, bell pepper, sprouts), and avoid Teflon fumes or incense near perches.',
      cta: { label: 'Visit Feather Paradise', path: '/worlds/feather-paradise' },
    };
  }
  if (q.includes('blood') || q.includes('donor')) {
    return {
      text: 'Our verified Pet Blood Donation Network connects healthy dog and cat donors across Chennai, Bengaluru, and Mumbai in urgent emergencies.',
      cta: { label: 'Open Blood Network', path: '/community' },
    };
  }
  if (q.includes('price') || q.includes('cost') || q.includes('fee') || q.includes('membership')) {
    return {
      text: 'General consultations start at ₹600, vaccinations at ₹950, and grooming spa at ₹1,200. With PawPass Essential (₹649/mo billed annually) unlimited OPD visits are included.',
      cta: { label: 'Compare PawPass Plans', path: '/membership' },
    };
  }
  return {
    text: `I’m Tavi, your SS Pet Clinic guide! I can help with vaccination timelines, Indian monsoon tick care, feline hydration, avian nutrition, emergency red flags, or booking a calm consultation (${CLINIC_INFO.hours}).`,
    cta: { label: 'Book a Consultation', path: '/booking' },
  };
}

export const AiAssistantWidget: React.FC = () => {
  const { chatOpen, setChatOpen, navigate } = useClinic();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Msg[]>([
    {
      id: 'm-welcome',
      from: 'bot',
      text: 'Vanakkam! I’m Tavi, your AI pet-care concierge for dogs, cats & birds. How can I help your companion today?',
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, chatOpen]);

  const sendText = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const userMsg: Msg = { id: `u-${Date.now()}`, from: 'user', text: clean };
    const reply = generateReply(clean);
    const botMsg: Msg = { id: `b-${Date.now() + 1}`, from: 'bot', ...reply };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    window.setTimeout(() => {
      setMessages((prev) => [...prev, botMsg]);
    }, 320);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.22 }}
            className="mb-3 w-[340px] sm:w-[375px] h-[480px] rounded-3xl bg-canvas border border-ink/15 shadow-editorial flex flex-col overflow-hidden"
            role="dialog"
            aria-label="Tavi AI Pet Care Assistant"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-ink text-canvas flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-gold text-ink flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-display text-base font-medium leading-none">Tavi Assistant</div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-canvas/60 mt-1">
                    SS Care AI · Instant Triage
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-canvas/15 flex items-center justify-center"
                aria-label="Close AI Assistant"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-grain">
              {messages.map((m) => (
                <div key={m.id} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      m.from === 'user'
                        ? 'bg-ink text-canvas rounded-br-sm'
                        : 'bg-paper border border-ink/10 text-ink rounded-bl-sm shadow-sm'
                    }`}
                  >
                    <p>{m.text}</p>
                    {m.cta && (
                      <button
                        type="button"
                        onClick={() => {
                          setChatOpen(false);
                          navigate(m.cta!.path);
                        }}
                        className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-dog hover:underline"
                      >
                        {m.cta.label}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {/* Quick Chips */}
            <div className="px-3 py-2 flex gap-1.5 overflow-x-auto border-t border-ink/8 bg-surface/60">
              {QUICK_PROMPTS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => sendText(chip)}
                  className="px-3 py-1 rounded-full bg-paper border border-ink/12 text-[11px] font-medium whitespace-nowrap hover:border-dog hover:text-dog transition-colors"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendText(input);
              }}
              className="p-3 bg-paper border-t border-ink/10 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about symptoms, diet, vaccines…"
                className="flex-1 px-3.5 py-2 rounded-full bg-surface/70 text-sm outline-none focus:ring-1 focus:ring-dog"
              />
              <button
                type="submit"
                className="w-9 h-9 rounded-full bg-ink text-canvas flex items-center justify-center hover:bg-dog transition-colors shrink-0"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setChatOpen(!chatOpen)}
        className="flex items-center gap-2.5 pl-4 pr-5 py-3 rounded-full bg-ink text-canvas shadow-editorial hover:bg-dog transition-colors border border-canvas/15"
        aria-label="Open Tavi AI Pet Care Assistant"
      >
        <MessageCircle className="w-4 h-4 text-gold" />
        <span className="text-sm font-semibold">Ask Tavi AI</span>
      </button>
    </div>
  );
};
