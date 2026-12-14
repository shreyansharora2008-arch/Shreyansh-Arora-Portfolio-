import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/portfolioData';
import { MaskedText } from './ui/MaskedText';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      className="relative bg-[#070707] text-white py-20 sm:py-28 lg:py-[7vw] px-5 sm:px-8 lg:px-[10vw] border-t border-white/10"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14 lg:mb-16">
          <p className="text-xs uppercase tracking-[0.22em] text-[#F16B0D] mb-3">
            09 — Questions &amp; Clarity
          </p>
          <MaskedText
            as="h2"
            text="Frequently Asked Questions"
            className="text-4xl sm:text-5xl lg:text-[4.8vw] leading-[1.06] tracking-[-0.03em] font-normal text-white"
          />
        </div>

        <div className="divide-y divide-white/15 border-t border-b border-white/15">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="group">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggle(idx)}
                  className="w-full py-6 sm:py-7 flex items-center justify-between gap-6 text-left cursor-pointer"
                >
                  <span
                    className={`text-lg sm:text-xl lg:text-2xl font-normal tracking-tight transition-colors duration-300 ${
                      isOpen
                        ? 'text-white'
                        : 'text-white/85 group-hover:text-white'
                    }`}
                  >
                    {item.question}
                  </span>

                  <span
                    className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen
                        ? 'border-[#F16B0D] bg-[#F16B0D] text-white rotate-180'
                        : 'border-white/25 text-white group-hover:border-white'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-7 pr-12 text-base sm:text-lg text-white/65 leading-relaxed font-light max-w-3xl">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
