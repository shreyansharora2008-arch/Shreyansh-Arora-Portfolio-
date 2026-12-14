import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { MaskedText } from './ui/MaskedText';
import { PillButton } from './ui/PillButton';

interface HeroSectionProps {
  ready: boolean;
  onExploreWork: () => void;
  onOpenContact: () => void;
}

interface FloatingProjectCard {
  id: string;
  num: string;
  title: string;
  category: string;
  type: 'image' | 'split-scroll' | 'tata' | 'research-split';
  src?: string;
}

const COL_1_PROJECTS: FloatingProjectCard[] = [
  {
    id: 'muskan',
    num: '01',
    title: 'Makeup with Muskan',
    category: 'Bridal Portfolio & Enquiry',
    type: 'split-scroll',
    src: '/assets/makeup-with-muskan/homepage.jpg',
  },
  {
    id: 'navya-overview',
    num: '02',
    title: 'Gollavalli Navya',
    category: 'Personal Portfolio Website',
    type: 'image',
    src: '/assets/gollavalli-navya/overview.jpg',
  },
  {
    id: 'chai-storefront',
    num: '04',
    title: 'Chai & Thali Junction',
    category: 'Brand Identity & Café',
    type: 'image',
    src: '/assets/chai-and-thali/storefront-brand.jpg',
  },
  {
    id: 'eduquest',
    num: '06',
    title: 'EduQuest AI',
    category: 'UI/UX Design • SDG 4',
    type: 'split-scroll',
    src: '/assets/eduquest-ai/landing.jpg',
  },
  {
    id: 'tata',
    num: '07',
    title: 'Tata Motors',
    category: '5 Evolution Timelines • 60 Reviews',
    type: 'tata',
  },
];

const COL_2_PROJECTS: FloatingProjectCard[] = [
  {
    id: 'isc-notes',
    num: '03',
    title: 'ISC Study Notes',
    category: 'Digital Product • ₹99/Ch',
    type: 'split-scroll',
    src: '/assets/isc-study-notes/landing.jpg',
  },
  {
    id: 'chai-maggi',
    num: '04',
    title: 'Chai & Thali Campaigns',
    category: 'Social Media Creatives',
    type: 'image',
    src: '/assets/chai-and-thali/maggi-chai-combo.jpg',
  },
  {
    id: 'aarya',
    num: '05',
    title: 'Aarya',
    category: 'Portfolio UI/UX Template',
    type: 'split-scroll',
    src: '/assets/aarya/homepage.jpg',
  },
  {
    id: 'navya-fit',
    num: '02',
    title: 'Gollavalli Navya — Fit',
    category: 'Operational Pillars UI',
    type: 'image',
    src: '/assets/gollavalli-navya/delegate-fit.jpg',
  },
  {
    id: 'research-split',
    num: '08–09',
    title: 'Pepsi vs Red Bull & Philips',
    category: 'Consumer & Survey Research',
    type: 'research-split',
  },
];

const FloatingCardVisual: React.FC<{ card: FloatingProjectCard }> = ({ card }) => {
  return (
    <div className="relative w-full h-[46vw] sm:h-[31vw] lg:h-[27vw] overflow-hidden bg-[#141414] border border-white/10 shrink-0">
      {card.type === 'image' && card.src && (
        <img
          src={card.src}
          alt={card.title}
          className="w-full h-full object-cover object-top"
        />
      )}

      {card.type === 'split-scroll' && card.src && (
        <div className="w-full h-full grid grid-cols-3 gap-2 p-2.5 bg-[#121212]">
          <div className="h-full overflow-hidden bg-white">
            <img
              src={card.src}
              alt={`${card.title} top`}
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="h-full overflow-hidden bg-white">
            <img
              src={card.src}
              alt={`${card.title} mid`}
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="h-full overflow-hidden bg-white">
            <img
              src={card.src}
              alt={`${card.title} bottom`}
              className="w-full h-full object-cover object-bottom"
            />
          </div>
        </div>
      )}

      {card.type === 'tata' && (
        <div className="w-full h-full p-6 sm:p-8 bg-gradient-to-br from-[#191412] via-[#121212] to-[#26120b] flex flex-col justify-between text-white">
          <div className="flex items-center justify-between text-xs font-mono text-[#F16B0D]">
            <span>07 — ACADEMIC MARKETING STUDY</span>
            <span>60 CUSTOMER REVIEWS</span>
          </div>
          <div>
            <h4 className="text-2xl sm:text-3xl font-normal tracking-tight mb-3">
              Tata Motors Evolution
            </h4>
            <div className="grid grid-cols-5 gap-2">
              {['Era 01', 'Era 02', 'Era 03', 'Era 04', 'Era 05'].map((era) => (
                <div
                  key={era}
                  className="py-2 text-center bg-white/10 border border-white/10 text-[11px] font-mono"
                >
                  {era}
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-xs text-center">
            <div className="py-1.5 bg-[#F16B0D]/20 border border-[#F16B0D]/40">Needs</div>
            <div className="py-1.5 bg-[#F16B0D]/20 border border-[#F16B0D]/40">Wants</div>
            <div className="py-1.5 bg-[#F16B0D]/20 border border-[#F16B0D]/40">Demand</div>
          </div>
        </div>
      )}

      {card.type === 'research-split' && (
        <div className="w-full h-full grid grid-cols-2 divide-x divide-white/15 bg-[#121318] text-white">
          <div className="p-5 sm:p-7 flex flex-col justify-between bg-gradient-to-br from-[#10172b] to-[#1a1116]">
            <span className="text-[10px] font-mono text-[#F16B0D]">08 — CONSUMER STUDY</span>
            <div>
              <h4 className="text-lg sm:text-2xl font-normal">Pepsi vs Red Bull</h4>
              <p className="text-xs text-white/65 mt-1">
                Google Forms • Video Interviews • Brand Choice
              </p>
            </div>
          </div>
          <div className="p-5 sm:p-7 flex flex-col justify-between bg-gradient-to-br from-[#12161c] to-[#171717]">
            <span className="text-[10px] font-mono text-[#F16B0D]">09 — PRIMARY SURVEY</span>
            <div>
              <h4 className="text-lg sm:text-2xl font-normal">Philips Lighting</h4>
              <p className="text-xs text-white/65 mt-1">
                SurveyMonkey • Purchasing Behaviour
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Subtle Bottom Label Overlay */}
      <div className="absolute bottom-0 inset-x-0 px-4 py-3 bg-gradient-to-t from-black/85 via-black/45 to-transparent flex items-end justify-between">
        <div>
          <span className="text-[10px] font-mono text-[#F16B0D] block">
            {card.num} • {card.category}
          </span>
          <span className="text-sm sm:text-base font-medium text-white">
            {card.title}
          </span>
        </div>
      </div>
    </div>
  );
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  ready,
  onExploreWork,
  onOpenContact,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      // Sticky active window is first 200vh of the 300vh section
      const stickyWindow = Math.max(1, el.offsetHeight - window.innerHeight);
      const passed = Math.min(stickyWindow, Math.max(0, -rect.top));
      setScrollProgress(passed / stickyWindow);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouseOffset({ x: nx, y: ny });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  // Exact Elena Voss shrink progression:
  // scale goes smoothly from 1.0 -> 0.5 over the first 82% of sticky scroll, then pins at 0.5
  const shrinkT = Math.min(1, scrollProgress / 0.82);
  // Smooth ease-in-out curve matching Elena Voss (0.99 -> 0.92 -> 0.75 -> 0.52 -> 0.5)
  const easedShrink =
    shrinkT < 0.5
      ? 2 * shrinkT * shrinkT
      : 1 - Math.pow(-2 * shrinkT + 2, 2) / 2;
  const heroScale = 1 - easedShrink * 0.5;

  // Background floating projects start blurred (24px, opacity 0.35) and become 100% crisp (0px, opacity 1) by ~50% scroll!
  const bgRevealT = Math.min(1, Math.max(0, (scrollProgress - 0.08) / 0.42));
  const bgOpacity = 0.35 + bgRevealT * 0.65;
  const bgBlur = 24 * (1 - bgRevealT);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full h-[300vh] bg-[#070707]"
    >
      {/* BACKGROUND LAYER: Dual Vertical Floating Project Columns (revealed crisp as hero minimizes) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 w-full h-full bg-[#070707] z-[1]"
      >
        <div
          className="sticky top-0 w-full h-screen px-4 sm:px-[4vw] flex gap-4 sm:gap-[2.5vw] overflow-hidden will-change-[opacity,filter]"
          style={{
            opacity: bgOpacity,
            filter: `blur(${bgBlur.toFixed(1)}px)`,
          }}
        >
          {/* Left Column (12s continuous upward marquee) */}
          <div className="w-1/2 h-fit">
            <div className="marquee-1 flex flex-col gap-4 sm:gap-[2.5vw]">
              {[...COL_1_PROJECTS, ...COL_1_PROJECTS].map((card, i) => (
                <FloatingCardVisual key={`c1-${card.id}-${i}`} card={card} />
              ))}
            </div>
          </div>

          {/* Right Column (20s slower upward marquee) */}
          <div className="w-1/2 h-fit">
            <div className="marquee-2 flex flex-col gap-4 sm:gap-[2.5vw]">
              {[...COL_2_PROJECTS, ...COL_2_PROJECTS].map((card, i) => (
                <FloatingCardVisual key={`c2-${card.id}-${i}`} card={card} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* FOREGROUND STICKY HERO CONTAINER (scales down 1.0 -> 0.5 with sharp corners, taking portrait & text with it) */}
      <div className="sticky top-0 w-full h-screen z-[2] flex items-center justify-center pointer-events-none">
        <div
          style={{
            transform: `scale(${heroScale})`,
            transformOrigin: 'center center',
          }}
          className="relative w-full h-full hero-gradient-surface px-5 sm:px-8 lg:px-[4vw] flex flex-col lg:flex-row justify-between items-start lg:items-center overflow-hidden shadow-[0_35px_120px_rgba(0,0,0,0.75)] will-change-transform pointer-events-auto"
        >
          {/* Left Column — Oversized Headline + Subtle Action Controls */}
          <div className="relative z-10 w-full lg:w-[48%] pt-24 sm:pt-28 lg:pt-0">
            {ready && (
              <MaskedText
                as="h1"
                text="Turning Ideas Into Digital Experiences."
                immediate
                delay={0.12}
                stagger={0.07}
                className="text-[12vw] sm:text-[9vw] lg:text-[6.4vw] leading-[1.06] tracking-[-0.03em] font-normal text-white"
              />
            )}

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.75, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 sm:mt-7 flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <PillButton
                label="Explore My Work"
                variant="white"
                onClick={onExploreWork}
                icon={<ArrowDownRight className="w-4 h-4" />}
                className="!py-2.5 !px-5 !text-xs sm:!text-sm"
              />
              <button
                type="button"
                onClick={onOpenContact}
                className="under-multi text-xs sm:text-sm text-white/90 hover:text-white tracking-wide cursor-pointer px-2 py-1"
              >
                Get in Touch →
              </button>
            </motion.div>
          </div>

          {/* CENTERPIECE — Shreyansh's 3D Studio Portrait Cutout overlapping between Headline & Right Text */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={ready ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 1.05, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="hero-mask-reveal relative lg:absolute z-20 mx-auto lg:mx-0 lg:left-1/2 lg:-translate-x-[45%] bottom-0 lg:bottom-[-6%] h-[44vh] sm:h-[52vh] lg:h-[92vh] flex items-end justify-center pointer-events-none select-none mt-auto lg:mt-0"
          >
            {/* 3D Perspective Cursor-Tilt Wrapper */}
            <div
              style={{
                transform: `perspective(1200px) rotateY(${(
                  mouseOffset.x * 5.5
                ).toFixed(2)}deg) rotateX(${(-mouseOffset.y * 3.5).toFixed(
                  2
                )}deg) translate3d(${(mouseOffset.x * 10).toFixed(1)}px, ${(
                  mouseOffset.y * 6
                ).toFixed(1)}px, 0)`,
                transition: 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="relative h-full flex items-end justify-center"
            >
              {/* Warm Crimson-Orange Studio Rim Aura behind Shreyansh */}
              <div
                aria-hidden="true"
                className="absolute bottom-[10%] w-[75%] h-[70%] rounded-full bg-[#F16B0D]/45 blur-[65px] -z-10"
              />
              <img
                src="/assets/profile/shreyansh-hero-cutout.png"
                alt="Shreyansh Arora portrait"
                className="h-full w-auto max-w-none object-contain object-bottom"
                style={{
                  maskImage:
                    'linear-gradient(to bottom, black 86%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, black 86%, transparent 100%)',
                }}
              />
            </div>
          </motion.div>

          {/* Right Edge Column (matching Elena Voss right-aligned positioning stack) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:flex relative z-10 w-[16%] h-[58vh] flex-col justify-between text-right py-[2vw]"
          >
            <p className="text-[1.25vw] leading-[1.2] text-white font-normal">
              Digital Marketer
              <br />
              &amp; Web Designer
            </p>
            <p className="text-[1.25vw] leading-[1.2] text-white font-normal">
              BBA – Artificial
              <br />
              Intelligence
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
