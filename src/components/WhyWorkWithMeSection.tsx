import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Layers, Sparkles } from 'lucide-react';
import { WHY_WORK_WITH_ME } from '../data/portfolioData';
import { MaskedText } from './ui/MaskedText';
import { TiltCard } from './ui/TiltCard';

const ICONS = {
  creative: Sparkles,
  execution: Layers,
  ai: Cpu,
};

export const WhyWorkWithMeSection: React.FC = () => {
  return (
    <section
      id="why-work-with-me"
      className="relative bg-[#070707] text-white py-24 sm:py-28 lg:py-[8vw] px-5 sm:px-8 lg:px-[4vw] overflow-hidden"
    >
      {/* Top Soft Ambient Orange Bleed */}
      <div
        aria-hidden="true"
        className="absolute -top-44 left-1/2 -translate-x-1/2 w-[110%] h-72 accent-gradient opacity-20 blur-[90px] pointer-events-none"
      />

      <div className="relative z-10 max-w-[1600px] mx-auto">
        {/* Centered Header */}
        <div className="text-center max-w-4xl mx-auto mb-16 lg:mb-20">
          <p className="text-xs uppercase tracking-[0.22em] text-[#F16B0D] mb-3">
            03 — Value Proposition
          </p>
          <MaskedText
            as="h2"
            text="Why Work With Me?"
            className="text-4xl sm:text-5xl lg:text-[5vw] leading-[1.05] tracking-[-0.03em] font-normal text-white mb-4"
          />
          <p className="text-base sm:text-lg lg:text-[1.25vw] text-white/65 font-light">
            Creative Thinking. Technical Execution. Meaningful Experiences.
          </p>
        </div>

        {/* 3-Column Feature Cards with Hairline Dividers & 3D Tilt */}
        <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-b border-white/15 divide-y lg:divide-y-0 lg:divide-x divide-white/15">
          {WHY_WORK_WITH_ME.map((item, idx) => {
            const Icon = ICONS[item.iconKey];
            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <TiltCard
                  intensity={7}
                  className="group h-full p-7 sm:p-10 lg:p-[2.8vw] flex flex-col justify-between gap-8 hover:bg-white/[0.025] transition-colors duration-300"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-[#F16B0D]/12 border border-[#F16B0D]/30 flex items-center justify-center text-[#F16B0D] transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-[#F16B0D] group-hover:text-white">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono text-white/35 group-hover:text-[#F16B0D] transition-colors">
                      {item.number}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-[1.85vw] leading-[1.2] font-normal text-white mb-3 tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-white/65 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
