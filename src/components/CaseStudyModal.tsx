import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  X,
} from 'lucide-react';
import {
  FLAGSHIP_PROJECTS,
  FlagshipProject,
  SUPPORTING_PROJECTS,
  SupportingProject,
} from '../data/portfolioData';

export type AnyProject =
  | { kind: 'flagship'; data: FlagshipProject }
  | { kind: 'supporting'; data: SupportingProject };

interface CaseStudyModalProps {
  selected: AnyProject | null;
  onClose: () => void;
  onSelect: (project: AnyProject) => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  selected,
  onClose,
  onSelect,
}) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (selected) {
      window.addEventListener('keydown', onKey);
    }
    return () => window.removeEventListener('keydown', onKey);
  }, [selected, onClose]);

  if (!selected) return null;

  const allProjects: AnyProject[] = [
    ...FLAGSHIP_PROJECTS.map((p) => ({ kind: 'flagship' as const, data: p })),
    ...SUPPORTING_PROJECTS.map((p) => ({ kind: 'supporting' as const, data: p })),
  ];

  const currentIdx = allProjects.findIndex((p) => p.data.id === selected.data.id);
  const prevProject =
    allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIdx + 1) % allProjects.length];
  const relatedProjects = allProjects
    .filter((p) => p.data.id !== selected.data.id)
    .slice(0, 3);

  const isFlagship = selected.kind === 'flagship';
  const project = selected.data;

  return (
    <AnimatePresence>
      <motion.div
        key={project.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[120] bg-[#070707] overflow-y-auto overflow-x-hidden"
      >
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 30, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="min-h-screen w-full bg-[#070707] text-white overflow-x-hidden"
        >
          {/* Sticky Top Bar */}
          <div className="sticky top-0 z-30 flex items-center justify-between px-5 sm:px-8 lg:px-[4vw] py-4 bg-[#070707]/85 backdrop-blur-xl border-b border-white/10">
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-1 rounded-full bg-white/10 text-xs font-mono text-[#F16B0D]">
                {project.number}
              </span>
              <span className="text-sm sm:text-base font-medium truncate max-w-[200px] sm:max-w-none">
                {project.title}
              </span>
            </div>

            <div className="flex items-center gap-3">
              {project.websiteUrl && (
                <a
                  href={project.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#111111] text-xs font-medium hover:bg-[#F4EFE9] transition-colors"
                >
                  <span>Visit Live Project</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              <button
                type="button"
                aria-label="Close case study"
                onClick={onClose}
                className="group w-10 h-10 rounded-full accent-gradient flex items-center justify-center text-white cursor-pointer"
              >
                <X className="w-5 h-5 transition-transform duration-500 group-hover:rotate-90" />
              </button>
            </div>
          </div>

          {/* 1-3. Full-Width Project Hero */}
          <div className="hero-gradient-surface px-5 sm:px-8 lg:px-[4vw] py-16 sm:py-20 lg:py-24 border-b border-white/15">
            <div className="max-w-6xl mx-auto">
              <p className="text-xs uppercase tracking-[0.22em] text-white/75 mb-3">
                Case Study {project.number} — {project.category}
              </p>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-white mb-6">
                {project.title}
              </h1>
              <p className="text-lg sm:text-xl text-white/90 max-w-3xl leading-relaxed">
                {project.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3.5 py-1.5 rounded-full bg-black/25 border border-white/20 text-xs font-medium text-white"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Main Case Study Body */}
          <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-[4vw] py-14 sm:py-20 space-y-16">
            {/* 4-5. Objective & Challenge */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              <div className="p-6 sm:p-8 rounded-2xl bg-[#161616] border border-white/10">
                <p className="text-xs uppercase tracking-[0.2em] text-[#F16B0D] mb-3">
                  01 — Project Objective
                </p>
                <p className="text-base sm:text-lg text-white/85 leading-relaxed">
                  {project.caseStudy.objective}
                </p>
              </div>
              <div className="p-6 sm:p-8 rounded-2xl bg-[#161616] border border-white/10">
                <p className="text-xs uppercase tracking-[0.2em] text-[#F16B0D] mb-3">
                  02 — The Challenge
                </p>
                <p className="text-base sm:text-lg text-white/85 leading-relaxed">
                  {project.caseStudy.challenge}
                </p>
              </div>
            </div>

            {/* 6. Individual Contribution & 8. Tools */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#111111] border border-white/15">
                <p className="text-xs uppercase tracking-[0.2em] text-[#F16B0D] mb-4">
                  03 — My Individual Contribution
                </p>
                <ul className="space-y-3">
                  {project.contribution.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-white/90">
                      <CheckCircle2 className="w-5 h-5 text-[#F16B0D] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {((isFlagship && (project as FlagshipProject).importantNote) ||
                  (!isFlagship && (project as SupportingProject).accuracyNote)) && (
                  <div className="mt-6 p-4 rounded-xl bg-[#F16B0D]/10 border border-[#F16B0D]/30 text-sm text-white/85">
                    {isFlagship
                      ? (project as FlagshipProject).importantNote
                      : (project as SupportingProject).accuracyNote}
                  </div>
                )}
              </div>

              {/* 7. Design & Development Process */}
              <div className="lg:col-span-5 space-y-4">
                <p className="text-xs uppercase tracking-[0.2em] text-[#F16B0D]">
                  04 — Design &amp; Process
                </p>
                {project.caseStudy.process.map((step) => (
                  <div
                    key={step.step}
                    className="p-5 rounded-xl bg-[#161616] border border-white/10"
                  >
                    <h3 className="text-sm font-medium text-white mb-1.5">
                      {step.step}
                    </h3>
                    <p className="text-sm text-white/70 leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 9. Actual Visual Assets & Screenshots */}
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#F16B0D] mb-5">
                05 — Visual Assets &amp; Execution
              </p>

              {isFlagship ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {(project as FlagshipProject).galleryImages.map((img, i) => (
                    <div
                      key={`${img.src}-${i}`}
                      className="rounded-2xl overflow-hidden bg-[#161616] border border-white/10 flex flex-col"
                    >
                      <div className="relative w-full aspect-[16/10] bg-[#0e0e0e] overflow-hidden">
                        <img
                          src={img.src}
                          alt={img.caption}
                          className={`w-full h-full object-cover ${
                            img.focusArea === 'top'
                              ? 'object-top'
                              : img.focusArea === 'bottom'
                              ? 'object-bottom'
                              : 'object-center'
                          }`}
                        />
                      </div>
                      <div className="p-4 text-xs sm:text-sm text-white/75 border-t border-white/10">
                        {img.caption}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (project as SupportingProject).image ? (
                <div className="rounded-2xl overflow-hidden bg-[#161616] border border-white/10 p-4 sm:p-6 flex flex-col sm:flex-row gap-6 items-center">
                  <div className="w-full sm:w-52 h-80 rounded-xl overflow-hidden border border-white/15 bg-white shrink-0">
                    <img
                      src={(project as SupportingProject).image}
                      alt={project.title}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 text-xs text-[#F16B0D] uppercase tracking-widest">
                      <Layers className="w-4 h-4" />
                      <span>Original Interface Capture</span>
                    </div>
                    <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                      Full interface layout preserved faithfully for {project.title}.
                    </p>
                    {project.websiteUrl && (
                      <a
                        href={project.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#111111] text-xs font-medium hover:bg-[#F4EFE9]"
                      >
                        <span>Open Template Preview</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ) : (
                <div className="p-6 sm:p-8 rounded-2xl bg-[#161616] border border-white/10 text-sm sm:text-base text-white/80">
                  Primary research study documented using verified questionnaire, interview, and framework analysis without fabricated charts or external metrics.
                </div>
              )}
            </div>

            {/* 10. Final Project Outcome */}
            <div className="p-7 sm:p-10 rounded-3xl bg-[#F4EFE9] text-[#111111]">
              <p className="text-xs uppercase tracking-[0.22em] text-[#F16B0D] font-medium mb-2">
                06 — Final Project Outcome
              </p>
              <p className="text-xl sm:text-2xl font-normal leading-snug text-[#111111]">
                {project.caseStudy.outcome}
              </p>
            </div>

            {/* 11. Related Projects */}
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-white/55 mb-5">
                Related Projects
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedProjects.map((rel) => (
                  <button
                    key={rel.data.id}
                    type="button"
                    onClick={() => onSelect(rel)}
                    className="text-left p-5 rounded-2xl bg-[#161616] border border-white/10 hover:border-[#F16B0D] transition-colors cursor-pointer"
                  >
                    <p className="text-xs font-mono text-[#F16B0D] mb-1">
                      {rel.data.number} • {rel.data.category}
                    </p>
                    <h4 className="text-lg font-medium text-white">{rel.data.title}</h4>
                  </button>
                ))}
              </div>
            </div>

            {/* 12. Previous / Next Navigation */}
            <div className="pt-8 border-t border-white/15 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onSelect(prevProject)}
                className="flex items-center gap-3 px-5 py-3.5 rounded-full bg-white/5 border border-white/15 hover:border-[#F16B0D] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#F16B0D]" />
                <div className="text-left">
                  <div className="text-[10px] uppercase tracking-widest text-white/50">
                    Previous
                  </div>
                  <div className="text-sm font-medium">{prevProject.data.title}</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onSelect(nextProject)}
                className="flex items-center justify-end gap-3 px-5 py-3.5 rounded-full bg-white/5 border border-white/15 hover:border-[#F16B0D] transition-colors cursor-pointer"
              >
                <div className="text-right">
                  <div className="text-[10px] uppercase tracking-widest text-white/50">
                    Next
                  </div>
                  <div className="text-sm font-medium">{nextProject.data.title}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#F16B0D]" />
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
