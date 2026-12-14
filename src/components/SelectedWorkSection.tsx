import React, { useEffect, useRef, useState } from 'react';
import { FLAGSHIP_PROJECTS, FlagshipProject } from '../data/portfolioData';
import { MaskedText } from './ui/MaskedText';
import { ProjectMockupStage } from './ProjectMockupStage';

interface SelectedWorkSectionProps {
  onSelectProject: (project: FlagshipProject) => void;
}

// Slide intervals within [0, 1] sticky scroll range for cards 1, 2, 3
const SLIDE_WINDOWS: [number, number][] = [
  [0.06, 0.32],
  [0.37, 0.63],
  [0.68, 0.94],
];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smoothstep = (t: number) => t * t * (3 - 2 * t);

export const SelectedWorkSection: React.FC<SelectedWorkSectionProps> = ({
  onSelectProject,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dimRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updatePositions = () => {
      const el = sectionRef.current;
      if (!el) return;

      // Only apply stacked sliding on lg+ desktop (mobile uses stacked vertical flow)
      if (window.innerWidth < 1024) return;

      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const passed = Math.min(scrollable, Math.max(0, -rect.top));
      const p = passed / scrollable;

      // Update continuous vertical hairline progress bar
      if (progressBarRef.current) {
        const barScale = 0.08 + p * 0.92;
        progressBarRef.current.style.transform = `scaleY(${barScale.toFixed(4)})`;
      }

      // Compute slide progress for cards 1, 2, 3
      const slideT = SLIDE_WINDOWS.map(([start, end]) =>
        smoothstep(clamp01((p - start) / (end - start)))
      );

      // Update active timeline dot cleanly when each card passes halfway
      let current = 0;
      for (let i = 0; i < slideT.length; i++) {
        if (slideT[i] >= 0.48) current = i + 1;
      }
      setActiveIndex((prev) => (prev === current ? prev : current));

      // Apply GPU-composited translate3d + subtle depth scale to each stacked card
      for (let i = 0; i < FLAGSHIP_PROJECTS.length; i++) {
        const cardEl = cardRefs.current[i];
        const dimEl = dimRefs.current[i];
        if (!cardEl) continue;

        const enterT = i === 0 ? 1 : slideT[i - 1];
        const nextCoverT = i < slideT.length ? slideT[i] : 0;

        const translateY = (1 - enterT) * 105; // 105% below -> 0% locked
        const depthScale = 1 - nextCoverT * 0.045;

        cardEl.style.transform = `translate3d(0, ${translateY.toFixed(
          3
        )}%, 0) scale(${depthScale.toFixed(4)})`;

        if (dimEl) {
          dimEl.style.opacity = (nextCoverT * 0.32).toFixed(3);
        }
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updatePositions);
    };

    updatePositions();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updatePositions, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updatePositions);
    };
  }, []);

  const jumpToProject = (index: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetP =
      index === 0
        ? 0.02
        : index === 1
        ? 0.34
        : index === 2
        ? 0.65
        : 0.96;
    const targetTop = el.offsetTop + targetP * scrollable;
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative bg-[#070707] lg:h-[360vh]"
    >
      {/* Sweeping Elena Voss .circle-clip Dome Arch Rising Over the Floating Marquee */}
      <div
        aria-hidden="true"
        className="w-full h-32 sm:h-44 lg:h-[24vh] absolute top-0 left-0 -translate-y-[85%] z-10 accent-gradient pointer-events-none"
        style={{
          clipPath: 'ellipse(72% 100% at 50% 100%)',
        }}
      />

      {/* Sticky 100vh Showcase Container (no `relative` class overriding `lg:sticky`) */}
      <div className="lg:sticky lg:top-0 lg:h-screen w-full overflow-hidden accent-gradient">
        <div className="relative z-10 max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-[4vw] pt-14 sm:pt-18 lg:pt-[4.2vw] pb-16 lg:pb-[3.5vw] lg:h-full flex flex-col justify-between">
          {/* Section Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8 lg:mb-[2.2vw] shrink-0">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-white/75 mb-2">
                02 — Flagship Portfolio
              </p>
              <MaskedText
                as="h2"
                text="Selected Work."
                className="text-4xl sm:text-5xl lg:text-[4.8vw] leading-[1.04] tracking-[-0.03em] text-white font-normal"
              />
            </div>
            <p className="max-w-md text-sm sm:text-base lg:text-[1.05vw] text-white/85 leading-relaxed">
              A collection of digital experiences, creative projects and marketing work built through design, research and experimentation.
            </p>
          </div>

          {/* Desktop Interactive Sticky Split View */}
          <div className="hidden lg:flex items-stretch gap-[3.5vw] flex-1 min-h-0">
            {/* Left Vertical Progress Timeline */}
            <div className="w-[31%] flex flex-col justify-center relative pl-7">
              {/* Hairline Track + Continuous Progress Fill */}
              <div className="absolute left-2 top-8 bottom-8 w-[1.5px] bg-white/25 rounded-full overflow-hidden">
                <div
                  ref={progressBarRef}
                  className="w-full h-full bg-white origin-top will-change-transform"
                  style={{ transform: 'scaleY(0.08)' }}
                />
              </div>

              <div className="flex flex-col gap-6">
                {FLAGSHIP_PROJECTS.map((project, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => jumpToProject(idx)}
                      className="relative text-left group cursor-pointer transition-all duration-300"
                    >
                      {/* Timeline Dot */}
                      <span
                        className={`absolute -left-[25px] top-2.5 w-3.5 h-3.5 rounded-full border transition-all duration-300 ${
                          isActive
                            ? 'bg-white border-white scale-115 shadow-[0_0_16px_rgba(255,255,255,0.85)]'
                            : idx < activeIndex
                            ? 'bg-white/85 border-white'
                            : 'bg-[#F06A0E] border-white/60 group-hover:scale-110'
                        }`}
                      />
                      <div
                        className={`transition-opacity duration-300 ${
                          isActive ? 'opacity-100' : 'opacity-65 group-hover:opacity-95'
                        }`}
                      >
                        <div className="flex items-center gap-2 text-xs font-mono text-white/75 mb-0.5">
                          <span>{project.number}</span>
                          <span>•</span>
                          <span>{project.category}</span>
                        </div>
                        <h3 className="text-[1.85vw] leading-[1.15] font-normal text-white tracking-tight">
                          {project.title}
                        </h3>
                        <p
                          className={`mt-1 text-xs xl:text-sm text-white/85 line-clamp-2 leading-snug transition-all duration-300 ${
                            isActive ? 'opacity-100 max-h-14' : 'opacity-0 max-h-0 overflow-hidden'
                          }`}
                        >
                          {project.shortTagline}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Stacked Cards Viewport (All 4 cards mounted & sliding smoothly over each other) */}
            <div className="relative flex-1 h-full min-h-[440px] max-h-[640px] my-auto rounded-2xl lg:rounded-3xl overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.35)]">
              {FLAGSHIP_PROJECTS.map((project, idx) => (
                <div
                  key={project.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  style={{
                    zIndex: idx + 1,
                    transform:
                      idx === 0
                        ? 'translate3d(0, 0%, 0) scale(1)'
                        : 'translate3d(0, 105%, 0) scale(1)',
                  }}
                  className="absolute inset-0 w-full h-full will-change-transform origin-top"
                >
                  <ProjectMockupStage
                    project={project}
                    onOpenCaseStudy={onSelectProject}
                  />
                  {/* Subtle Darkening Overlay as the next card slides over this one */}
                  <div
                    ref={(el) => {
                      dimRefs.current[idx] = el;
                    }}
                    aria-hidden="true"
                    className="absolute inset-0 bg-black pointer-events-none rounded-2xl lg:rounded-3xl"
                    style={{ opacity: 0 }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Mobile & Tablet Stacked Cards (Responsive Vertical Flow) */}
          <div className="flex flex-col gap-8 lg:hidden">
            {FLAGSHIP_PROJECTS.map((project) => (
              <div key={project.id}>
                <ProjectMockupStage
                  project={project}
                  onOpenCaseStudy={onSelectProject}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
