import React, { Suspense, lazy, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import Lottie from 'lottie-react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Droplets,
  HeartHandshake,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  ANIMAL_WORLDS,
  CARE_JOURNEY_STEPS,
  CLINIC_INFO,
  MEMBERSHIP_TIERS,
  STORE_PRODUCTS,
  TESTIMONIALS,
} from '../data/clinicData';
import { EMERGENCY_BEACON_LOTTIE, PAW_PULSE_LOTTIE } from '../data/lottieAssets';
import { useClinic } from '../context/ClinicContext';
import { formatINR, usePrefersReducedMotion } from '../utils/format';
import { ProductArtBadge, SpeciesIllustration } from '../components/illustrations/AnimalArtwork';
import { WebGLBoundary } from '../components/three/WebGLBoundary';
import { InteractiveVetTable } from '../components/sections/InteractiveVetTable';
import { Species } from '../types';

gsap.registerPlugin(ScrollTrigger);

const HeroSanctuaryCanvas = lazy(() => import('../components/three/HeroSanctuaryCanvas'));

export const HomePage: React.FC = () => {
  const { navigate, addToCart, setCartOpen, liteMode, webglSupported } = useClinic();
  const reducedMotion = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const show3D = webglSupported && !liteMode;

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.story-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 84%',
              once: true,
            },
          },
        );
      });

      gsap.to('.hero-parallax-text', {
        yPercent: -14,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-stage',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleHeroSpeciesClick = (species: Species) => {
    if (species === 'dog') navigate('/worlds/paw-kingdom');
    if (species === 'cat') navigate('/worlds/whisker-garden');
    if (species === 'bird') navigate('/worlds/feather-paradise');
  };

  const heroFallback = (
    <div className="w-full h-full flex items-center justify-center gap-4 px-6">
      <div className="w-1/3 max-w-[260px]">
        <SpeciesIllustration species="dog" />
      </div>
      <div className="w-1/3 max-w-[240px] -mt-6">
        <SpeciesIllustration species="bird" />
      </div>
      <div className="w-1/3 max-w-[240px]">
        <SpeciesIllustration species="cat" />
      </div>
    </div>
  );

  return (
    <div ref={containerRef} className="overflow-x-hidden">
      {/* 1. FULL-SCREEN CINEMATIC 3D HERO */}
      <section className="hero-stage relative min-h-[100svh] flex flex-col justify-between pt-24 pb-10 bg-grain">
        {/* Background radial sunlit warmth */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 70% 60% at 55% 45%, rgba(241, 223, 189, 0.52) 0%, rgba(247, 243, 236, 0) 70%)',
          }}
        />

        {/* 3D Interactive Animal Stage */}
        <div className="absolute inset-x-0 top-16 bottom-12 sm:bottom-8 z-0">
          {show3D ? (
            <WebGLBoundary fallback={heroFallback}>
              <Suspense fallback={heroFallback}>
                <HeroSanctuaryCanvas
                  reducedMotion={reducedMotion}
                  onSelectSpecies={handleHeroSpeciesClick}
                />
              </Suspense>
            </WebGLBoundary>
          ) : (
            heroFallback
          )}
        </div>

        {/* Hero Typography Overlay */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pt-6 sm:pt-12 pointer-events-none">
          <div className="hero-parallax-text max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-paper/85 border border-ink/10 shadow-soft mb-5 pointer-events-auto"
            >
              <span className="w-5 h-5">
                <Lottie animationData={PAW_PULSE_LOTTIE} loop={!reducedMotion} />
              </span>
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-ink">
                SS Pet Clinic · India · By Tavoryn Labs
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.08 }}
              className="font-display text-5xl sm:text-6xl lg:text-[5.2rem] font-normal leading-[0.98] tracking-[-0.025em] text-ink text-balance"
            >
              Every Paw.{' '}
              <span className="italic text-dog">Every Feather.</span>{' '}
              Every Life. Matters.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-5 text-base sm:text-lg text-ink-muted max-w-xl leading-relaxed bg-canvas/65 sm:bg-transparent backdrop-blur-[2px] sm:backdrop-blur-0 rounded-2xl p-2 sm:p-0"
            >
              Step inside India’s calmest 3D veterinary sanctuary. Dedicated worlds for dogs, cats, and birds—backed by fear-free doctors, 24×7 emergency ICU, and digital pet passports.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3 }}
              className="mt-7 flex flex-wrap items-center gap-3 pointer-events-auto"
            >
              <button
                type="button"
                onClick={() => navigate('/booking')}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-ink text-canvas text-sm font-semibold hover:bg-dog transition-colors shadow-editorial"
              >
                Book Appointment
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  document.getElementById('vet-services-stage')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-paper/90 text-ink border border-ink/15 text-sm font-semibold hover:border-ink/45 transition-colors shadow-soft"
              >
                Explore Our Services
              </button>
            </motion.div>
          </div>
        </div>

        {/* Bottom Interactive Companion Bar */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 mt-auto pt-36 sm:pt-44 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {ANIMAL_WORLDS.map((w) => (
              <button
                key={w.slug}
                type="button"
                onClick={() => navigate(w.route)}
                className="group inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-paper/90 border border-ink/12 hover:border-ink transition-all shadow-soft text-xs font-semibold"
              >
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: w.accentHex }} />
                <span>{w.companionName}</span>
                <span className="text-ink-muted font-normal hidden sm:inline">→ {w.name}</span>
              </button>
            ))}
          </div>

          <a
            href={`tel:${CLINIC_INFO.emergencyPhone}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emergency-soft border border-emergency/25 text-emergency text-xs font-semibold self-start sm:self-auto"
          >
            <span className="w-4 h-4">
              <Lottie animationData={EMERGENCY_BEACON_LOTTIE} loop={!reducedMotion} />
            </span>
            24×7 ICU: {CLINIC_INFO.emergencyPhone}
          </a>
        </div>
      </section>

      {/* 2. EDITORIAL PHILOSOPHY & TRUST */}
      <section className="py-20 sm:py-28 bg-paper border-y border-ink/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="story-reveal grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-mono uppercase tracking-[0.22em] text-dog mb-4">
                The Sanctuary Philosophy
              </p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.06] text-ink">
                Medicine doesn’t need to feel cold, loud, or <span className="italic text-cat">rushed.</span>
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-5">
              <p className="text-ink-muted leading-relaxed">
                Designed from the ground up for Indian homes and climates—from resilient Indie dogs and indoor Persian cats to delicate ringnecks and cockatiels—we separate every species acoustically so fear never enters the exam room.
              </p>
              <div className="grid grid-cols-3 gap-4 pt-3 border-t border-ink/10">
                <div>
                  <div className="font-display text-3xl text-ink">26k+</div>
                  <div className="text-xs text-ink-muted">Lives Cared For</div>
                </div>
                <div>
                  <div className="font-display text-3xl text-ink">24×7</div>
                  <div className="text-xs text-ink-muted">ICU & Blood Bank</div>
                </div>
                <div>
                  <div className="font-display text-3xl text-ink">4.9★</div>
                  <div className="text-xs text-ink-muted">Parent Trust</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THREE INTERACTIVE ANIMAL WORLDS */}
      <section className="py-24 sm:py-32 bg-canvas">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="story-reveal flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.22em] text-ink-muted mb-3">
                Three Tailored Environments
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-normal text-ink">
                One clinic. Three serene <span className="italic">worlds.</span>
              </h2>
            </div>
            <p className="text-sm text-ink-muted max-w-md">
              Choose a sanctuary world to meet its animated 3D companion, test playful actions, and explore species-specific care protocols.
            </p>
          </div>

          <div className="space-y-10">
            {ANIMAL_WORLDS.map((world, idx) => (
              <div
                key={world.slug}
                className="story-reveal rounded-[2.2rem] p-7 sm:p-11 border border-ink/10 transition-transform hover:-translate-y-1 duration-300"
                style={{ backgroundColor: world.envBg }}
              >
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
                    idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="aspect-[4/3] max-w-md mx-auto">
                      <SpeciesIllustration species={world.species} className="w-full h-full drop-shadow-sm" />
                    </div>
                  </div>
                  <div className={`lg:col-span-7 space-y-5 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className="px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-wider text-white"
                        style={{ backgroundColor: world.accentHex }}
                      >
                        0{idx + 1} · {world.name}
                      </span>
                      <span className="text-xs text-ink-muted font-medium">
                        Companion: {world.companionName} ({world.companionBreed})
                      </span>
                    </div>
                    <h3 className="font-display text-3xl sm:text-5xl font-normal text-ink leading-tight">
                      {world.tagline}
                    </h3>
                    <p className="text-ink-muted leading-relaxed max-w-xl">{world.description}</p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {world.stats.map((st) => (
                        <div
                          key={st.label}
                          className="px-4 py-2 rounded-2xl bg-paper/85 border border-ink/8"
                        >
                          <div className="font-mono text-sm font-semibold text-ink">{st.value}</div>
                          <div className="text-[11px] text-ink-muted">{st.label}</div>
                        </div>
                      ))}
                    </div>

                    <div className="pt-3 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => navigate(world.route)}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white text-sm font-semibold hover:opacity-90 transition-opacity"
                        style={{ backgroundColor: world.accentHex }}
                      >
                        Enter {world.name}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate('/booking', { prefill: { species: world.species } })}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-paper text-ink border border-ink/15 text-sm font-semibold hover:border-ink/40 transition-colors"
                      >
                        Book {world.species === 'dog' ? 'Dog' : world.species === 'cat' ? 'Cat' : 'Bird'} Visit
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE 3D VETERINARY SERVICE TABLE */}
      <section id="vet-services-stage" className="py-24 sm:py-32 bg-paper border-y border-ink/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="story-reveal max-w-2xl mb-14">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-dog mb-3">
              Interactive Examination Stage
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-normal text-ink leading-tight">
              Touch any object on the table to discover <span className="italic">our care.</span>
            </h2>
            <p className="text-ink-muted mt-3">
              Stethoscope, medical kit, botanical shampoo, food bowl, or emergency cross—transparent INR pricing and instant specialist booking.
            </p>
          </div>

          <div className="story-reveal">
            <InteractiveVetTable />
          </div>
        </div>
      </section>

      {/* 5. PET CARE JOURNEY */}
      <section className="py-24 sm:py-28 bg-canvas">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="story-reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.22em] text-cat mb-3">
                What To Expect
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-normal text-ink">
                Your pet’s calm care <span className="italic">journey.</span>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/services')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-dog"
            >
              View all clinic services
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="story-reveal grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {CARE_JOURNEY_STEPS.map((st) => (
              <div
                key={st.step}
                className="p-6 rounded-3xl bg-paper border border-ink/10 flex flex-col justify-between gap-6"
              >
                <div className="font-mono text-2xl font-medium" style={{ color: st.accent }}>
                  {st.step}
                </div>
                <div>
                  <h3 className="font-display text-xl font-normal text-ink leading-snug">
                    {st.title}
                  </h3>
                  <p className="text-xs text-ink-muted leading-relaxed mt-2">{st.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. STORE & MEMBERSHIP SPLIT PREVIEW */}
      <section className="py-24 sm:py-28 bg-surface/65 border-y border-ink/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-20">
          {/* Store Highlights */}
          <div className="story-reveal">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.22em] text-bird mb-2">
                  Curated Pet Apothecary
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-normal text-ink">
                  Nutrition & rituals, vet-approved.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('/store')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink text-canvas text-sm font-semibold hover:bg-dog transition-colors self-start sm:self-auto"
              >
                <ShoppingBag className="w-4 h-4" />
                Visit Full Store
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {STORE_PRODUCTS.slice(0, 3).map((prod) => (
                <div
                  key={prod.id}
                  className="p-5 rounded-3xl bg-paper border border-ink/10 flex flex-col justify-between gap-5 hover:shadow-soft transition-shadow"
                >
                  <div>
                    <div className="h-44 relative mb-4">
                      <ProductArtBadge category={prod.category} accentHex={prod.accentHex} />
                      {prod.badge && (
                        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-ink text-canvas text-[10px] font-mono uppercase tracking-wider">
                          {prod.badge}
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-mono uppercase tracking-wider text-ink-muted">
                      {prod.category} · {prod.weight}
                    </div>
                    <h3 className="font-display text-2xl font-normal text-ink mt-1">
                      {prod.name}
                    </h3>
                    <p className="text-xs text-ink-muted mt-1.5 line-clamp-2">{prod.description}</p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-ink/8">
                    <span className="font-mono text-lg font-semibold text-ink">
                      {formatINR(prod.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        addToCart(prod, 1);
                        setCartOpen(true);
                      }}
                      className="px-4 py-2 rounded-full bg-ink text-canvas text-xs font-semibold hover:bg-dog transition-colors"
                    >
                      Add to Basket
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* PawPass Banner */}
          <div className="story-reveal rounded-[2.2rem] bg-ink text-canvas p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-canvas/10 text-gold text-xs font-mono uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" />
                PawPass Wellness Membership
              </div>
              <h3 className="font-display text-3xl sm:text-5xl font-normal leading-tight">
                Preventive peace of mind, from <span className="italic text-gold">₹649/month.</span>
              </h3>
              <p className="text-canvas/70 max-w-xl text-sm sm:text-base leading-relaxed">
                Unlimited OPD consultations, annual vaccinations, grooming spa sessions, digital health passport, and store savings across dogs, cats & birds.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-col gap-3">
              {MEMBERSHIP_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  className="flex items-center justify-between px-5 py-3.5 rounded-2xl bg-canvas/8 border border-canvas/15"
                >
                  <div>
                    <div className="font-display text-xl">{tier.name}</div>
                    <div className="text-xs text-canvas/60">{tier.petLimit}</div>
                  </div>
                  <div className="font-mono text-sm text-gold">
                    {formatINR(tier.annualPrice)}/mo
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={() => navigate('/membership')}
                className="mt-2 w-full py-3.5 rounded-full bg-gold text-ink text-sm font-semibold hover:bg-canvas transition-colors"
              >
                Compare Plans & Estimate Savings
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. DIGITAL PASSPORT & COMMUNITY PORTALS */}
      <section className="py-24 sm:py-28 bg-canvas">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="story-reveal max-w-2xl mb-12">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-ink-muted mb-3">
              Beyond Clinic Walls
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-normal text-ink">
              A complete pet-care <span className="italic">ecosystem.</span>
            </h2>
          </div>

          <div className="story-reveal grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: <ShieldCheck className="w-6 h-6" />,
                title: 'Digital Pet Passport',
                desc: 'QR vaccination wallet, microchip ID, weight history & live bookings.',
                action: 'Open Passport',
                path: '/passport' as const,
                accent: '#3B6655',
              },
              {
                icon: <Droplets className="w-6 h-6" />,
                title: 'Blood Donation Network',
                desc: 'Verified canine & feline donors across Chennai, Bengaluru & Mumbai.',
                action: 'Find or Register',
                path: '/community' as const,
                accent: '#B43B2E',
              },
              {
                icon: <HeartHandshake className="w-6 h-6" />,
                title: 'Adoption & Lost/Found',
                desc: 'Reunite lost companions fast or welcome a vaccinated Indie friend home.',
                action: 'Visit Community',
                path: '/community' as const,
                accent: '#C86135',
              },
              {
                icon: <BookOpen className="w-6 h-6" />,
                title: 'Encyclopedia & Emergency',
                desc: 'Indian-climate breed care guides, monsoon articles & toxin triage.',
                action: 'Read Knowledge Hub',
                path: '/knowledge' as const,
                accent: '#1F6B88',
              },
            ].map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() => navigate(item.path)}
                className="group text-left p-7 rounded-3xl bg-paper border border-ink/10 hover:border-ink/35 transition-all flex flex-col justify-between gap-8"
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-white"
                  style={{ backgroundColor: item.accent }}
                >
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-display text-2xl font-normal text-ink">{item.title}</h3>
                  <p className="text-xs text-ink-muted leading-relaxed mt-2">{item.desc}</p>
                  <div
                    className="inline-flex items-center gap-1.5 text-xs font-semibold mt-5 group-hover:translate-x-1 transition-transform"
                    style={{ color: item.accent }}
                  >
                    {item.action}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS */}
      <section className="py-20 sm:py-24 bg-paper border-y border-ink/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="story-reveal mb-12">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-dog mb-2">
              Pet Parent Voices
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-normal text-ink">
              Trusted across Indian cities.
            </h2>
          </div>
          <div className="story-reveal grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="p-6 rounded-3xl bg-canvas border border-ink/8 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <div className="flex gap-1 text-gold">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-ink/90">“{t.quote}”</p>
                </div>
                <div className="pt-3 border-t border-ink/10">
                  <div className="font-semibold text-sm text-ink">{t.parentName}</div>
                  <div className="text-xs text-ink-muted">
                    {t.petDetail} · {t.city}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. MEMORABLE BOOKING FINALE */}
      <section className="py-24 sm:py-32 bg-canvas">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center story-reveal space-y-7">
          <div className="w-16 h-16 mx-auto">
            <Lottie animationData={PAW_PULSE_LOTTIE} loop={!reducedMotion} />
          </div>
          <p className="text-xs font-mono uppercase tracking-[0.24em] text-dog">
            Ready When You Are
          </p>
          <h2 className="font-display text-4xl sm:text-6xl font-normal text-ink leading-[1.04]">
            Give your companion a vet visit they’ll <span className="italic text-cat">never fear.</span>
          </h2>
          <p className="text-ink-muted max-w-xl mx-auto">
            Book your calm consultation, vaccine booster, grooming spa, or avian checkup in under 60 seconds with instant digital confirmation.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => navigate('/booking')}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-ink text-canvas text-sm font-semibold hover:bg-dog transition-colors shadow-editorial"
            >
              Book Appointment Now
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <a
              href={`tel:${CLINIC_INFO.emergencyPhone}`}
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-paper border border-ink/15 text-sm font-semibold text-ink hover:border-emergency hover:text-emergency transition-colors"
            >
              <Phone className="w-4 h-4" />
              24×7 Emergency Line
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
