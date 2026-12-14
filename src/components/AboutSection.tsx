import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, GraduationCap, Trophy } from 'lucide-react';
import { JOURNEY_TIMELINE, PROFILE } from '../data/portfolioData';
import { MaskedText } from './ui/MaskedText';
import { TiltCard } from './ui/TiltCard';

type JourneyTab = 'education' | 'experience' | 'leadership';

export const AboutSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<JourneyTab>('education');

  return (
    <section
      id="about"
      className="relative bg-[#070707] text-white py-20 sm:py-28 lg:py-[7vw] px-5 sm:px-8 lg:px-[4vw] border-t border-white/10"
    >
      <div className="max-w-[1600px] mx-auto">
        {/* Top Editorial Heading */}
        <div className="max-w-4xl mb-14 lg:mb-20">
          <p className="text-xs uppercase tracking-[0.22em] text-[#F16B0D] mb-3">
            04 — About Me
          </p>
          <MaskedText
            as="h2"
            text="Design That Speaks to Your Audience."
            className="text-4xl sm:text-5xl lg:text-[4.8vw] leading-[1.05] tracking-[-0.03em] text-white font-normal mb-3"
          />
          <p className="text-lg sm:text-xl lg:text-[1.45vw] text-white/60 font-light">
            Creative Thinking Meets Digital Technology.
          </p>
        </div>

        {/* Main 2-Column Editorial Bio + 3D Portrait Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Real Profile Portrait inside 3D Tilt Frame */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <TiltCard intensity={7} className="relative">
              {/* Warm Ambient Glow Behind Frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2rem] accent-gradient opacity-20 blur-2xl pointer-events-none"
              />

              <div className="relative rounded-3xl overflow-hidden bg-[#161616] border border-white/15 p-3 shadow-[0_30px_90px_rgba(0,0,0,0.65)]">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#111111]">
                  <img
                    src={PROFILE.photo}
                    alt="Shreyansh Arora portrait"
                    className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />
                  {/* Subtle Gradient Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />

                  {/* Floating Identity Panel */}
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-black/55 backdrop-blur-xl border border-white/15">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#F16B0D] mb-0.5">
                      Shreyansh Arora
                    </p>
                    <p className="text-sm text-white font-normal">
                      BBA – Artificial Intelligence • Universal AI University
                    </p>
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Right: Editorial Narrative + Interactive Journey Timeline */}
          <div className="lg:col-span-7 flex flex-col gap-10">
            <div className="space-y-5">
              {PROFILE.aboutCopy.map((para, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="text-base sm:text-lg lg:text-[1.2vw] leading-[1.65] text-white/80 font-light"
                >
                  {para}
                </motion.p>
              ))}
            </div>

            {/* Personal Journey Timeline Tabs */}
            <div className="rounded-3xl bg-[#111111] border border-white/15 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
                <span className="text-xs uppercase tracking-[0.2em] text-white/55">
                  Personal Journey Timeline
                </span>

                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'education' as const, label: 'Education', icon: GraduationCap },
                    { id: 'experience' as const, label: 'Experience', icon: Briefcase },
                    { id: 'leadership' as const, label: 'Leadership', icon: Trophy },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                          active
                            ? 'accent-gradient text-white shadow-md'
                            : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Animated Timeline Content */}
              <div className="pt-6">
                {activeTab === 'education' && (
                  <div className="relative pl-6 space-y-6 border-l border-white/15">
                    {JOURNEY_TIMELINE.education.map((edu, i) => (
                      <motion.div
                        key={edu.institution}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08, duration: 0.45 }}
                        className="relative"
                      >
                        <span className="absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#F16B0D] ring-4 ring-[#111111]" />
                        <h4 className="text-lg font-medium text-white">
                          {edu.institution}
                        </h4>
                        <p className="text-sm text-white/80 mt-0.5">{edu.detail}</p>
                        <p className="text-xs font-mono text-white/50 mt-1">
                          {edu.period}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                )}

                {activeTab === 'experience' && (
                  <div className="relative pl-6 space-y-6 border-l border-white/15">
                    {JOURNEY_TIMELINE.experience.map((exp, i) => (
                      <motion.div
                        key={exp.role}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08, duration: 0.45 }}
                        className="relative"
                      >
                        <span className="absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#F16B0D] ring-4 ring-[#111111]" />
                        <h4 className="text-lg font-medium text-white">{exp.role}</h4>
                        <p className="text-sm text-white/80 mt-0.5">{exp.detail}</p>
                        <p className="text-xs font-mono text-white/50 mt-1">
                          {exp.period}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                )}

                {activeTab === 'leadership' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {JOURNEY_TIMELINE.leadership.map((item, i) => (
                      <motion.div
                        key={item}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05, duration: 0.4 }}
                        className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10 flex items-start gap-2.5"
                      >
                        <Award className="w-4 h-4 text-[#F16B0D] shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm text-white/85 leading-snug">
                          {item}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
