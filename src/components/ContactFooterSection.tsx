import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { MaskedText } from './ui/MaskedText';
import { PillButton } from './ui/PillButton';

interface ContactFooterSectionProps {
  onOpenContact: () => void;
  onExploreWork: () => void;
}

export const ContactFooterSection: React.FC<ContactFooterSectionProps> = ({
  onOpenContact,
  onExploreWork,
}) => {
  return (
    <footer
      id="contact"
      className="relative bg-[#070707] text-white pt-20 sm:pt-28 pb-10 px-5 sm:px-8 lg:px-[4vw] overflow-hidden"
    >
      {/* Dramatic Ambient Orange-Crimson Footer Glow */}
      <div
        aria-hidden="true"
        className="absolute -bottom-36 left-1/2 -translate-x-1/2 w-[125%] h-[420px] pointer-events-none"
        style={{
          background:
            'radial-gradient(60% 75% at 50% 100%, rgba(241,107,13,0.52) 0%, rgba(230,20,22,0.28) 45%, transparent 78%)',
          filter: 'blur(40px)',
        }}
      />

      {/* Subtle Floating 3D Geometric Rings in Background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-20"
      >
        <div
          className="w-[56vw] h-[56vw] max-w-[760px] max-h-[760px] rounded-full border border-white/20"
          style={{ transform: 'perspective(900px) rotateX(68deg)' }}
        />
      </div>

      <div className="relative z-10 max-w-[1600px] mx-auto">
        {/* Frosted Glass Footer Card (matching Elena Voss #footer card) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-[2rem] bg-black/25 border border-white/25 backdrop-blur-2xl p-7 sm:p-12 lg:p-[4vw] shadow-[0_30px_100px_rgba(0,0,0,0.6)]"
        >
          {/* Top Row */}
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-10 pb-12 border-b border-white/15">
            <div className="lg:w-[34%]">
              <div className="text-2xl sm:text-3xl lg:text-[2.1vw] font-medium tracking-[0.14em] uppercase mb-4">
                <span className="text-white">SHREYANSH</span>{' '}
                <span className="text-white/45">ARORA</span>
              </div>
              <p className="text-sm text-white/65 leading-relaxed max-w-sm">
                {PROFILE.professionalDescription}
              </p>
            </div>

            <div className="lg:w-[60%] lg:text-right flex flex-col lg:items-end gap-6">
              <MaskedText
                as="h2"
                text="Have an Idea? Let's Build Something Meaningful."
                className="text-3xl sm:text-5xl lg:text-[3.7vw] leading-[1.08] tracking-[-0.03em] font-normal text-white"
              />
              <p className="text-base sm:text-lg text-white/75 max-w-xl">
                Have a project, collaboration or creative idea in mind? I&apos;d love to hear about it.
              </p>
              <div className="flex flex-wrap items-center lg:justify-end gap-3 pt-2">
                <PillButton
                  label="Get in Touch"
                  variant="white"
                  onClick={onOpenContact}
                />
                <PillButton
                  label="Explore My Work"
                  variant="outline"
                  onClick={onExploreWork}
                  showDot={false}
                  icon={<ArrowUpRight className="w-4 h-4" />}
                />
              </div>
            </div>
          </div>

          {/* Bottom Positioning & Direct Actions Row */}
          <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-white/50 mb-2">
                Positioning
              </p>
              <div className="flex flex-wrap gap-2">
                {PROFILE.positioning.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-xs text-white/80"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenContact}
              className="under-multi text-sm text-white/85 hover:text-[#F16B0D] transition-colors self-start sm:self-center cursor-pointer"
            >
              Compose Project Inquiry →
            </button>
          </div>
        </motion.div>

        {/* Legal / Signature Bottom Bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50 px-2">
          <p>© 2026 Shreyansh Arora. All rights reserved.</p>
          <p>Turning Ideas Into Digital Experiences.</p>
        </div>
      </div>
    </footer>
  );
};
