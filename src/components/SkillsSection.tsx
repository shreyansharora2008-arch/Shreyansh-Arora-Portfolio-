import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { MaskedText } from './ui/MaskedText';

export const SkillsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollOffset, setScrollOffset] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const passed = Math.min(scrollable, Math.max(0, -rect.top));
      const ratio = passed / scrollable;
      setScrollOffset(ratio);
      const idx = Math.min(
        SKILL_CATEGORIES.length - 1,
        Math.floor(ratio * SKILL_CATEGORIES.length)
      );
      setActiveIndex(idx);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Desktop horizontal travel inspired by Elena Voss .services-row
  const translatePercent = 18 - scrollOffset * 68;

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative bg-[#070707] text-white lg:h-[235vh] border-t border-white/10"
    >
      <div className="lg:sticky lg:top-0 lg:min-h-screen w-full flex flex-col justify-center py-20 lg:py-[4vw] overflow-hidden">
        {/* Intro Header */}
        <div className="px-5 sm:px-8 lg:px-[4vw] max-w-[1600px] w-full mx-auto mb-10 lg:mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#F16B0D] mb-3">
              05 — Skills &amp; Expertise
            </p>
            <MaskedText
              as="h2"
              text="What I Bring to the Table."
              className="text-4xl sm:text-5xl lg:text-[4.8vw] leading-[1.05] tracking-[-0.03em] font-normal text-white"
            />
          </div>

          {/* Interactive Category Quick Selector */}
          <div className="flex flex-wrap gap-2">
            {SKILL_CATEGORIES.map((cat, idx) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                  activeIndex === idx
                    ? 'bg-white text-[#111111] border-white'
                    : 'bg-white/5 text-white/70 border-white/15 hover:border-white/40'
                }`}
              >
                {cat.number} {cat.title.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop Scroll-Linked Horizontal Cards Track */}
        <div className="hidden lg:block w-full overflow-visible">
          <div
            className="flex gap-[2vw] px-[4vw] will-change-transform transition-transform duration-150 ease-out"
            style={{ transform: `translate3d(${translatePercent}%, 0, 0)` }}
          >
            {SKILL_CATEGORIES.map((category, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={category.id}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`service-card relative shrink-0 w-[28vw] min-h-[29vw] rounded-2xl p-[2vw] bg-[#161616] border border-white/20 overflow-hidden flex flex-col justify-between transition-transform duration-500 ${
                    isActive ? 'service-card-active border-white/40 -translate-y-1' : ''
                  }`}
                >
                  {/* Signature Elena Voss Radial Spotlight Orange-Crimson Fill */}
                  <div
                    aria-hidden="true"
                    className="radial-mask-bg-fill accent-gradient absolute inset-0 opacity-0 pointer-events-none"
                  />

                  {/* Card Header */}
                  <div className="relative z-10 flex items-start justify-between gap-4">
                    <span className="text-xs font-mono tracking-widest text-white/70">
                      {category.number}
                    </span>
                    <div
                      className={`w-[2.8vw] h-[2.8vw] rounded-full border flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? 'bg-white text-[#111111] border-white'
                          : 'bg-transparent text-white border-white/30'
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Card Title & Skills */}
                  <div className="relative z-10 space-y-4">
                    <div>
                      <h3 className="text-[1.9vw] leading-[1.15] font-normal text-white mb-2">
                        {category.title}
                      </h3>
                      <p className="text-sm text-white/80 leading-relaxed">
                        {category.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded-full bg-black/35 border border-white/15 text-xs text-white/95 backdrop-blur-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet Grid Fallback */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 px-5 sm:px-8 lg:hidden">
          {SKILL_CATEGORIES.map((category, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={category.id}
                onClick={() => setActiveIndex(idx)}
                className={`service-card relative rounded-2xl p-6 bg-[#161616] border border-white/15 overflow-hidden flex flex-col justify-between gap-6 ${
                  isActive ? 'service-card-active' : ''
                }`}
              >
                <div
                  aria-hidden="true"
                  className="radial-mask-bg-fill accent-gradient absolute inset-0 opacity-0 pointer-events-none"
                />
                <div className="relative z-10 flex items-center justify-between">
                  <span className="text-xs font-mono text-white/60">
                    {category.number}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-white/80" />
                </div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-normal text-white mb-2">
                    {category.title}
                  </h3>
                  <p className="text-sm text-white/75 mb-4">{category.summary}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-full bg-black/35 border border-white/15 text-xs text-white/90"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
