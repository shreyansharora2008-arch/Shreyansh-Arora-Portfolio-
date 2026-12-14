import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import { CERTIFICATIONS, TOOLS_LIST } from '../data/portfolioData';
import { MaskedText } from './ui/MaskedText';
import { ElasticDivider } from './ui/ElasticDivider';
import { ToolLogo } from './ui/ToolLogo';

const TOOL_ACCENTS: Record<string, string> = {
  ChatGPT: 'rgba(16, 163, 127, 0.35)',
  Claude: 'rgba(217, 119, 87, 0.38)',
  Canva: 'rgba(90, 50, 250, 0.38)',
  Lovable: 'rgba(255, 59, 127, 0.36)',
  Antigravity: 'rgba(241, 107, 13, 0.42)',
  Vercel: 'rgba(255, 255, 255, 0.25)',
  Webflow: 'rgba(20, 110, 245, 0.38)',
  'Three.js': 'rgba(241, 107, 13, 0.34)',
  GSAP: 'rgba(10, 228, 72, 0.32)',
  SurveyMonkey: 'rgba(0, 191, 111, 0.35)',
};

export const ToolsAndCertificationsSection: React.FC = () => {
  const toolsRef = useRef<HTMLElement>(null);
  const [activeToolIdx, setActiveToolIdx] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [pinnedIdx, setPinnedIdx] = useState<number | null>(null);
  const [cardTilt, setCardTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });
  const [hoveredCert, setHoveredCert] = useState<number | null>(null);

  // Scroll-linked sequential highlight across all 10 tools + gentle idle cycle when hovered/pinned are idle
  useEffect(() => {
    const onScroll = () => {
      if (hoveredIdx !== null || pinnedIdx !== null) return;
      const el = toolsRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewH = window.innerHeight;
      if (rect.bottom < 0 || rect.top > viewH) return;
      // Map section travel across viewport [0 -> 1] onto all 10 tools
      const total = rect.height + viewH * 0.4;
      const progress = Math.min(0.999, Math.max(0, (viewH * 0.85 - rect.top) / total));
      const idx = Math.floor(progress * TOOLS_LIST.length);
      setActiveToolIdx(idx);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [hoveredIdx, pinnedIdx]);

  // Smooth spotlight auto-cycle when section is visible and user isn't hovering/pinning
  useEffect(() => {
    if (hoveredIdx !== null || pinnedIdx !== null) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setActiveToolIdx((prev) => (prev + 1) % TOOLS_LIST.length);
    }, 1700);
    return () => window.clearInterval(timer);
  }, [hoveredIdx, pinnedIdx]);

  const highlightedIdx = hoveredIdx ?? pinnedIdx ?? activeToolIdx;

  const handleCardMouseMove = (e: React.MouseEvent<HTMLButtonElement>, idx: number) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setHoveredIdx(idx);
    setCardTilt({ rx: -ny * 16, ry: nx * 16 });
  };

  const handleCardMouseLeave = () => {
    setHoveredIdx(null);
    setCardTilt({ rx: 0, ry: 0 });
  };

  return (
    <>
      {/* SECTION 06 — TOOLS & TECHNOLOGY */}
      <section
        id="tools"
        ref={toolsRef}
        className="relative bg-[#070707] text-white py-20 sm:py-28 lg:py-[7vw] border-t border-white/10 overflow-hidden"
      >
        <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-[4vw] mb-12 lg:mb-16">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs uppercase tracking-[0.22em] text-[#F16B0D] mb-3">
              06 — Tools &amp; Technology
            </p>
            <MaskedText
              as="h2"
              text="Tools I Create With"
              className="text-4xl sm:text-5xl lg:text-[4.8vw] leading-[1.06] tracking-[-0.03em] font-normal text-white mb-4"
            />
            <p className="text-sm sm:text-base text-white/60">
              Platforms, frameworks, and creative tools used across design, web development, AI workflows, and market research.
            </p>
          </div>

          {/* 3D Perspective Depth Stage — Each Tool Elevates & Illuminates Sequentially or on Hover */}
          <div
            className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5"
            style={{ perspective: '1300px', transformStyle: 'preserve-3d' }}
          >
            {TOOLS_LIST.map((tool, idx) => {
              const isHighlighted = highlightedIdx === idx;
              const isHovered = hoveredIdx === idx;
              const accentGlow = TOOL_ACCENTS[tool.name] || 'rgba(241, 107, 13, 0.35)';

              // True 3D transform: highlighted card pops forward in Z-space, others sit subtly angled in depth
              const restRotY = ((idx % 5) - 2) * -4.5;
              const restRotX = idx < 5 ? 4 : -4;
              const transform3D = isHovered
                ? `perspective(1100px) translate3d(0, -10px, 64px) rotateX(${cardTilt.rx.toFixed(
                    2
                  )}deg) rotateY(${cardTilt.ry.toFixed(2)}deg) scale(1.06)`
                : isHighlighted
                ? `perspective(1100px) translate3d(0, -8px, 48px) rotateX(0deg) rotateY(0deg) scale(1.05)`
                : `perspective(1100px) translate3d(0, 0, -28px) rotateX(${restRotX}deg) rotateY(${restRotY}deg) scale(0.95)`;

              return (
                <motion.div
                  key={tool.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ delay: idx * 0.04, duration: 0.55 }}
                  className={isHighlighted ? 'relative z-20' : 'relative z-10'}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <button
                    type="button"
                    onMouseMove={(e) => handleCardMouseMove(e, idx)}
                    onMouseLeave={handleCardMouseLeave}
                    onClick={() =>
                      setPinnedIdx((prev) => (prev === idx ? null : idx))
                    }
                    style={{
                      transform: transform3D,
                      transformStyle: 'preserve-3d',
                      transition:
                        'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s ease, opacity 0.45s ease, box-shadow 0.5s ease',
                      boxShadow: isHighlighted
                        ? `0 26px 60px -12px ${accentGlow}, 0 0 0 1px rgba(241,107,13,0.6)`
                        : '0 10px 30px rgba(0,0,0,0.45)',
                      opacity: isHighlighted ? 1 : 0.72,
                    }}
                    className={`relative w-full h-full text-left rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4 min-w-0 cursor-pointer overflow-hidden border ${
                      isHighlighted
                        ? 'bg-[#191919] border-[#F16B0D]/85'
                        : 'bg-[#101010] border-white/10 hover:border-white/30'
                    }`}
                  >
                    {/* Internal 3D Radial Highlight Glow */}
                    <div
                      aria-hidden="true"
                      className="absolute -top-12 -right-12 w-32 h-32 rounded-full blur-2xl pointer-events-none transition-opacity duration-500"
                      style={{
                        background: accentGlow,
                        opacity: isHighlighted ? 0.95 : 0,
                      }}
                    />

                    {/* Top Row: Brand Vector Logo + Category Tag */}
                    <div
                      className="relative z-10 flex items-center justify-between gap-2 min-w-0"
                      style={{
                        transform: isHighlighted ? 'translateZ(26px)' : 'translateZ(0px)',
                        transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                    >
                      <div
                        className={`w-11 h-11 shrink-0 rounded-xl border flex items-center justify-center p-2 transition-all duration-400 ${
                          isHighlighted
                            ? 'bg-white/10 border-white/25 scale-110'
                            : 'bg-white/[0.04] border-white/10 grayscale-[45%]'
                        }`}
                      >
                        <ToolLogo name={tool.name} className="w-full h-full" />
                      </div>
                      <span
                        className={`text-[10px] uppercase tracking-wider truncate text-right transition-colors ${
                          isHighlighted ? 'text-[#F16B0D]' : 'text-white/45'
                        }`}
                      >
                        {tool.tag}
                      </span>
                    </div>

                    {/* Tool Title & Active Index */}
                    <div
                      className="relative z-10 flex items-baseline justify-between gap-2"
                      style={{
                        transform: isHighlighted ? 'translateZ(18px)' : 'translateZ(0px)',
                        transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                    >
                      <div
                        className={`text-base sm:text-lg font-medium tracking-tight truncate transition-colors ${
                          isHighlighted ? 'text-white' : 'text-white/80'
                        }`}
                      >
                        {tool.name}
                      </div>
                      <span className="text-[10px] font-mono text-white/35 shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </div>

          {/* Interactive Tool Spotlight Status Strip (1..10 quick selector) */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {TOOLS_LIST.map((tool, idx) => {
              const isHighlighted = highlightedIdx === idx;
              return (
                <button
                  key={`dot-${tool.name}`}
                  type="button"
                  onClick={() => {
                    setPinnedIdx(idx);
                    setActiveToolIdx(idx);
                  }}
                  className={`px-3 py-1 rounded-full text-[11px] font-medium border transition-all cursor-pointer ${
                    isHighlighted
                      ? 'bg-[#F16B0D] text-white border-[#F16B0D]'
                      : 'bg-white/[0.04] text-white/55 border-white/10 hover:text-white'
                  }`}
                >
                  {tool.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Continuous Subtle Horizontal Logo Strip */}
        <div className="relative w-full overflow-hidden border-y border-white/10 py-5 bg-white/[0.02]">
          <div className="tools-marquee-track flex items-center gap-10 w-max">
            {[...TOOLS_LIST, ...TOOLS_LIST, ...TOOLS_LIST].map((tool, i) => (
              <div
                key={`strip-${tool.name}-${i}`}
                className="flex items-center gap-3 text-white/65 hover:text-white transition-colors"
              >
                <ToolLogo name={tool.name} className="w-5 h-5 shrink-0" />
                <span className="text-lg sm:text-xl font-normal tracking-tight whitespace-nowrap">
                  {tool.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 07 — CERTIFICATIONS & LEARNING */}
      <section
        id="certifications"
        className="relative bg-[#070707] text-white py-20 sm:py-28 lg:py-[7vw] px-5 sm:px-8 lg:px-[4vw]"
      >
        <div className="max-w-[1600px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#F16B0D] mb-3">
                07 — Certifications &amp; Learning
              </p>
              <MaskedText
                as="h2"
                text="Always Learning. Always Building."
                className="text-4xl sm:text-5xl lg:text-[4.8vw] leading-[1.06] tracking-[-0.03em] font-normal text-white"
              />
            </div>
            <p className="max-w-md text-sm sm:text-base text-white/60">
              Verified workshops and foundational courses across generative AI workflows and capital markets.
            </p>
          </div>

          <div className="relative">
            <ElasticDivider />
            {CERTIFICATIONS.map((cert, idx) => (
              <React.Fragment key={cert.title}>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: idx * 0.08, duration: 0.55 }}
                  onMouseEnter={() => setHoveredCert(idx)}
                  onMouseLeave={() => setHoveredCert(null)}
                  className="py-7 sm:py-9 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group transition-colors"
                >
                  <div className="flex items-start sm:items-center gap-4">
                    <span
                      className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                        hoveredCert === idx
                          ? 'bg-[#F16B0D] border-[#F16B0D] text-white'
                          : 'border-white/20 text-white/70'
                      }`}
                    >
                      <BookOpen className="w-4 h-4" />
                    </span>
                    <div>
                      <h3 className="text-xl sm:text-2xl lg:text-[1.85vw] font-normal text-white group-hover:text-[#F16B0D] transition-colors">
                        {cert.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/55 mt-0.5">
                        {cert.focus}
                      </p>
                    </div>
                  </div>

                  <span className="text-xs sm:text-sm uppercase tracking-[0.18em] text-white/60 font-mono sm:text-right">
                    {cert.issuer}
                  </span>
                </motion.div>
                <ElasticDivider />
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
