import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BarChart3, ClipboardList, Layers, Sparkles } from 'lucide-react';
import { SUPPORTING_PROJECTS, SupportingProject } from '../data/portfolioData';
import { MaskedText } from './ui/MaskedText';
import { TiltCard } from './ui/TiltCard';

interface SupportingProjectsSectionProps {
  onSelectProject: (project: SupportingProject) => void;
}

export const SupportingProjectsSection: React.FC<SupportingProjectsSectionProps> = ({
  onSelectProject,
}) => {
  return (
    <section
      id="explorations"
      className="relative bg-[#F4EFE9] text-[#111111] py-20 sm:py-24 lg:py-[7vw] px-5 sm:px-8 lg:px-[4vw] border-b border-black/10"
    >
      <div className="max-w-[1600px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#111111]/55 mb-2">
              UI/UX Concepts &amp; Market Research
            </p>
            <MaskedText
              as="h2"
              text="More Experiments & Explorations"
              className="text-3xl sm:text-5xl lg:text-[4.4vw] leading-[1.05] tracking-[-0.03em] text-[#111111] font-normal"
            />
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#111111]/70 leading-relaxed">
            Template UI explorations, concept interfaces, and primary &amp; secondary market research studies across automotive, beverages, and lighting.
          </p>
        </div>

        {/* 5-Project Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {SUPPORTING_PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={idx === 0 ? 'md:col-span-2 lg:col-span-1' : ''}
            >
              <TiltCard
                intensity={5}
                className="group h-full rounded-2xl bg-white border border-black/10 hover:border-[#F16B0D]/60 p-5 sm:p-6 flex flex-col justify-between shadow-[0_12px_36px_rgba(0,0,0,0.05)] hover:shadow-[0_24px_60px_rgba(241,107,13,0.12)] transition-all duration-300"
              >
                <div>
                  {/* Top Row */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-mono text-[#111111]/45">
                      {project.number} / {project.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={`Inspect ${project.title}`}
                      className="w-9 h-9 rounded-full border border-black/15 flex items-center justify-center text-[#111111] group-hover:bg-[#111111] group-hover:text-white transition-colors cursor-pointer"
                    >
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>

                  {/* Authentic Visual Preview */}
                  <div
                    onClick={() => onSelectProject(project)}
                    className="relative w-full aspect-[16/10] rounded-xl overflow-hidden mb-5 bg-[#121212] border border-black/10 cursor-pointer"
                  >
                    {project.visualType === 'screenshot-scroll' && project.image ? (
                      <div className="w-full h-full flex items-center justify-center gap-2 p-2.5 bg-[#161616]">
                        <div className="w-[38%] h-full rounded-lg overflow-hidden border border-white/10 bg-white">
                          <img
                            src={project.image}
                            alt={`${project.title} top preview`}
                            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>
                        <div className="w-[38%] h-full rounded-lg overflow-hidden border border-white/10 bg-white">
                          <img
                            src={project.image}
                            alt={`${project.title} middle layout`}
                            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>
                        <div className="hidden sm:flex flex-1 h-full rounded-lg bg-white/5 border border-white/10 flex-col items-center justify-center p-2 text-center">
                          <Layers className="w-4 h-4 text-[#F16B0D] mb-1.5" />
                          <span className="text-[10px] text-white/75 leading-tight">
                            UI/UX Layout
                          </span>
                        </div>
                      </div>
                    ) : project.visualType === 'research-timeline' ? (
                      <div className="w-full h-full p-4 bg-gradient-to-br from-[#141414] to-[#231914] text-white flex flex-col justify-between">
                        <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-[#F16B0D]">
                          <span>5 Evolution Timelines</span>
                          <span>60 Reviews</span>
                        </div>
                        <div className="grid grid-cols-5 gap-1.5 items-center my-2">
                          {['T1', 'T2', 'T3', 'T4', 'T5'].map((t) => (
                            <div
                              key={t}
                              className="rounded-md bg-white/10 border border-white/15 py-2 text-center text-[10px] font-mono text-white/85"
                            >
                              {t}
                            </div>
                          ))}
                        </div>
                        <div className="grid grid-cols-3 gap-1.5">
                          {['Needs', 'Wants', 'Demand'].map((cat) => (
                            <div
                              key={cat}
                              className="rounded bg-[#F16B0D]/15 border border-[#F16B0D]/35 py-1 text-center text-[10px] text-white/90"
                            >
                              {cat}
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : project.visualType === 'comparison-study' ? (
                      <div className="w-full h-full p-4 bg-gradient-to-br from-[#0e1526] via-[#141414] to-[#241315] text-white flex flex-col justify-between">
                        <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-white/60">
                          <span>Consumer Research</span>
                          <BarChart3 className="w-3.5 h-3.5 text-[#F16B0D]" />
                        </div>
                        <div className="flex items-center justify-center gap-3">
                          <span className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/15 text-xs font-medium">
                            Pepsi
                          </span>
                          <span className="text-xs font-mono text-[#F16B0D]">VS</span>
                          <span className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/15 text-xs font-medium">
                            Red Bull
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1.5 justify-center">
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-white/80">
                            Google Forms
                          </span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-white/80">
                            Interview Videos
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="w-full h-full p-4 bg-gradient-to-br from-[#12161c] to-[#191919] text-white flex flex-col justify-between">
                        <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-white/60">
                          <span>Independent Primary Study</span>
                          <ClipboardList className="w-3.5 h-3.5 text-[#F16B0D]" />
                        </div>
                        <div className="space-y-1.5">
                          <div className="text-xs font-medium text-white/90">
                            SurveyMonkey Questionnaire
                          </div>
                          <p className="text-[11px] text-white/65 leading-snug">
                            Structured lighting preference &amp; buying-behaviour research questions.
                          </p>
                        </div>
                        <div className="text-[10px] text-[#F16B0D]/90 flex items-center gap-1">
                          <Sparkles className="w-3 h-3" />
                          <span>Verified Primary Research Scope</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-[#111111] mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#111111]/75 leading-relaxed mb-4">
                    {project.description}
                  </p>
                </div>

                {/* Footer Actions & Tags */}
                <div className="pt-4 border-t border-black/10 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="text-xs font-medium text-[#111111] hover:text-[#F16B0D] transition-colors cursor-pointer inline-flex items-center gap-1"
                  >
                    <span>Read Breakdown</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  {project.websiteUrl ? (
                    <a
                      href={project.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-[#111111]/65 hover:text-[#111111] inline-flex items-center gap-1"
                    >
                      <span>Live Template</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-[11px] text-[#111111]/45">
                      {project.tools[0]}
                    </span>
                  )}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
