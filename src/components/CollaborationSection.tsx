import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Briefcase, Layers, Search, Sparkles } from 'lucide-react';
import { COLLABORATION_CATEGORIES } from '../data/portfolioData';
import { MaskedText } from './ui/MaskedText';

const CATEGORY_ICONS = [Layers, Sparkles, Briefcase, Search];

export const CollaborationSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = COLLABORATION_CATEGORIES[activeIdx];

  const handlePrev = () => {
    setActiveIdx(
      (prev) =>
        (prev - 1 + COLLABORATION_CATEGORIES.length) %
        COLLABORATION_CATEGORIES.length
    );
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % COLLABORATION_CATEGORIES.length);
  };

  return (
    <section
      id="collaboration"
      className="relative bg-[#070707] text-white py-20 sm:py-28 lg:py-[7vw] px-5 sm:px-8 lg:px-[4vw] border-t border-white/10"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12 lg:mb-14">
          <p className="text-xs uppercase tracking-[0.22em] text-[#F16B0D] mb-3">
            08 — Collaboration &amp; Scope
          </p>
          <MaskedText
            as="h2"
            text="Built Through Collaboration."
            className="text-4xl sm:text-5xl lg:text-[4.8vw] leading-[1.06] tracking-[-0.03em] font-normal text-white"
          />
        </div>

        {/* Centered Dark Card (matching Elena Voss #testimonials layout) */}
        <div className="rounded-3xl bg-[#111111] border border-white/15 p-7 sm:p-10 lg:p-12 text-center shadow-[0_30px_90px_rgba(0,0,0,0.55)]">
          {/* Category Nodes Strip */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
            {COLLABORATION_CATEGORIES.map((cat, idx) => {
              const Icon = CATEGORY_ICONS[idx % CATEGORY_ICONS.length];
              const isActive = idx === activeIdx;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={cat.label}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-medium transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'border-[#F16B0D] bg-[#F16B0D]/15 text-white scale-105 shadow-[0_0_24px_rgba(241,107,13,0.28)]'
                      : 'border-white/15 bg-white/[0.03] text-white/55 hover:text-white hover:border-white/30'
                  }`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 ${
                      isActive ? 'text-[#F16B0D]' : 'text-white/45'
                    }`}
                  />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl mx-auto space-y-4"
            >
              <p className="text-sm font-medium text-[#F16B0D] tracking-wide uppercase">
                {active.label}
              </p>
              <h3 className="text-2xl sm:text-3xl font-normal text-white tracking-tight">
                {active.heading}
              </h3>
              <p className="text-base sm:text-lg text-white/75 leading-relaxed font-light">
                {active.summary}
              </p>

              <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
                {active.projects.map((p) => (
                  <span
                    key={p}
                    className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-white/85"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Prev / Next Controls */}
        <div className="mt-7 flex items-center justify-center gap-3">
          <button
            type="button"
            aria-label="Previous collaboration category"
            onClick={handlePrev}
            className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-[#F16B0D] hover:bg-[#F16B0D] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label="Next collaboration category"
            onClick={handleNext}
            className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-[#F16B0D] hover:bg-[#F16B0D] transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
