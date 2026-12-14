import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Layers, Sparkles, ArrowLeft, ArrowRight, Eye } from 'lucide-react';
import { FlagshipProject } from '../data/portfolioData';
import { TiltCard } from './ui/TiltCard';

interface ProjectMockupStageProps {
  project: FlagshipProject;
  onOpenCaseStudy: (project: FlagshipProject) => void;
}

export const ProjectMockupStage: React.FC<ProjectMockupStageProps> = ({
  project,
  onOpenCaseStudy,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [scrollFocus, setScrollFocus] = useState<'top' | 'middle' | 'bottom'>('top');

  // Reset internal slide when project changes
  React.useEffect(() => {
    setActiveSlide(0);
    setScrollFocus('top');
  }, [project.id]);

  const scrollPositionClass = {
    top: 'object-top',
    middle: 'object-center',
    bottom: 'object-bottom',
  }[scrollFocus];

  return (
    <TiltCard
      intensity={6}
      className="relative w-full h-full rounded-2xl lg:rounded-3xl bg-[#F4EFE9] text-[#111111] border border-black/10 shadow-[0_30px_90px_rgba(0,0,0,0.35)] overflow-hidden flex flex-col justify-between p-4 sm:p-6 lg:p-7"
    >
      {/* Subtle Top Ambient Accent */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-25 pointer-events-none"
        style={{ background: project.accentTone }}
      />

      {/* Top Browser / Mockup Meta Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-black/10">
        <div className="flex items-center gap-2.5">
          <span className="px-2.5 py-1 rounded-full bg-[#111111] text-white text-[11px] font-mono tracking-wider">
            {project.number}
          </span>
          <span className="text-xs sm:text-sm font-medium text-[#111111]/70">
            {project.category}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {project.websiteUrl && (
            <a
              href={project.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/5 hover:bg-black/10 text-xs font-medium text-[#111111] transition-colors"
            >
              <span>{project.websiteLabel || 'Live Site'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
          <button
            type="button"
            onClick={() => onOpenCaseStudy(project)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#111111] hover:bg-[#F16B0D] text-white text-xs font-medium transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Case Study</span>
          </button>
        </div>
      </div>

      {/* Central 3D Device / Visual Mockup Area */}
      <div className="relative z-10 flex-1 min-h-[260px] sm:min-h-[320px] lg:min-h-0 flex items-center justify-center py-3 sm:py-4 overflow-hidden">
        {/* VARIANT 1 & 3: 3D Laptop + Full-Page Scrolling Capture (Muskan & ISC Notes) */}
        {(project.mockupType === 'laptop-scroll' || project.mockupType === 'laptop-product') && (
          <div className="relative w-full h-full flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-6">
            {/* 3D Laptop Frame */}
            <div className="relative w-full lg:w-[68%] flex flex-col items-center">
              <div
                className="w-full rounded-t-xl bg-[#161616] p-2 sm:p-2.5 border border-black/20 shadow-[0_24px_60px_rgba(0,0,0,0.28)]"
                style={{ transform: 'perspective(1200px) rotateY(-4deg) rotateX(2deg)' }}
              >
                {/* Laptop Top Camera Bezel */}
                <div className="flex items-center justify-between px-2 pb-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#ff5f56]" />
                    <span className="w-2 h-2 rounded-full bg-[#ffbd2e]" />
                    <span className="w-2 h-2 rounded-full bg-[#27c93f]" />
                  </div>
                  <div className="px-3 py-0.5 rounded-full bg-white/10 text-[10px] text-white/70 truncate max-w-[180px]">
                    {project.websiteLabel}
                  </div>
                  <div className="w-6" />
                </div>

                {/* Screen Viewport — 3-band crisp showcase + focus toggle */}
                <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden bg-[#0c0c0c] flex gap-1.5 p-1.5">
                  {/* Primary Crisp Strip showing exact screenshot */}
                  <div className="relative flex-1 h-full rounded overflow-hidden bg-white">
                    <img
                      src={project.primaryImage}
                      alt={`${project.title} live website preview`}
                      className={`w-full h-full object-cover transition-all duration-700 ${scrollPositionClass}`}
                    />
                  </div>
                  {/* Secondary Floating Scroll Strip */}
                  <div className="hidden sm:block w-[28%] h-full rounded overflow-hidden bg-white/95 border border-black/10 relative">
                    <img
                      src={project.primaryImage}
                      alt={`${project.title} full layout`}
                      className="w-full h-full object-contain bg-[#111111]"
                    />
                    <span className="absolute bottom-1.5 left-1.5 right-1.5 text-[9px] text-center bg-black/75 text-white py-0.5 rounded">
                      Full Scroll
                    </span>
                  </div>
                </div>
              </div>
              {/* Metallic Laptop Base */}
              <div className="w-[106%] h-2.5 rounded-b-xl bg-gradient-to-b from-[#d4d4d8] to-[#71717a] shadow-lg" />
            </div>

            {/* Floating Interactive Detail Cards */}
            <div className="w-full lg:w-[30%] flex flex-row lg:flex-col gap-2.5 justify-between">
              <div className="flex-1 rounded-xl bg-white/90 border border-black/10 p-3 shadow-md backdrop-blur-md">
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#111111]/50 mb-1">
                  Inspect Section
                </p>
                <div className="flex lg:flex-col gap-1.5">
                  {(['top', 'middle', 'bottom'] as const).map((pos) => (
                    <button
                      key={pos}
                      type="button"
                      onClick={() => setScrollFocus(pos)}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-left transition-all cursor-pointer ${
                        scrollFocus === pos
                          ? 'bg-[#111111] text-white'
                          : 'bg-black/5 text-[#111111]/75 hover:bg-black/10'
                      }`}
                    >
                      {pos === 'top'
                        ? '01 Hero View'
                        : pos === 'middle'
                        ? project.id === 'makeup-with-muskan'
                          ? '02 Bridal Gallery'
                          : '02 Chapter Bundle'
                        : project.id === 'makeup-with-muskan'
                        ? '03 Enquiry Form'
                        : '03 Delivery & FAQ'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="hidden sm:block flex-1 rounded-xl bg-[#111111] text-white p-3 shadow-lg">
                <div className="flex items-center gap-1.5 text-[#F16B0D] text-[10px] uppercase tracking-wider mb-1">
                  <Sparkles className="w-3 h-3" />
                  <span>
                    {project.id === 'makeup-with-muskan'
                      ? 'WhatsApp Flow'
                      : 'Digital Product'}
                  </span>
                </div>
                <p className="text-[11px] leading-relaxed text-white/80">
                  {project.id === 'makeup-with-muskan'
                    ? 'Form captures date, time & details → opens prefilled WhatsApp for customer to press Send.'
                    : 'Chapter-wise notes at ₹99 via Instamojo, WhatsApp Business & Meta Ads (₹100/day plan).'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* VARIANT 2: 3D Multi-Tab Laptop Mockup (Gollavalli Navya — 4 real 1024px screens) */}
        {project.mockupType === 'laptop-tabs' && (
          <div className="relative w-full h-full flex flex-col items-center justify-center gap-3">
            <div className="relative w-full max-w-[640px] flex flex-col items-center">
              <div
                className="w-full rounded-t-xl bg-[#18181b] p-2 sm:p-2.5 border border-black/20 shadow-[0_26px_60px_rgba(0,0,0,0.3)]"
                style={{ transform: 'perspective(1200px) rotateX(2deg)' }}
              >
                <div className="flex items-center justify-between px-2 pb-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#ff5f56]" />
                    <span className="w-2 h-2 rounded-full bg-[#ffbd2e]" />
                    <span className="w-2 h-2 rounded-full bg-[#27c93f]" />
                  </div>
                  <div className="flex items-center gap-1 overflow-x-auto">
                    {project.galleryImages.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        className={`px-2 py-0.5 rounded text-[10px] font-medium transition-colors cursor-pointer ${
                          activeSlide === idx
                            ? 'bg-[#DC2626] text-white'
                            : 'bg-white/10 text-white/70 hover:bg-white/20'
                        }`}
                      >
                        0{idx + 1}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden bg-[#f5f3ef]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={project.galleryImages[activeSlide].src}
                      src={project.galleryImages[activeSlide].src}
                      alt={project.galleryImages[activeSlide].caption}
                      initial={{ opacity: 0, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="w-full h-full object-cover object-top"
                    />
                  </AnimatePresence>
                </div>
              </div>
              <div className="w-[105%] h-2.5 rounded-b-xl bg-gradient-to-b from-[#d4d4d8] to-[#71717a] shadow-lg" />
            </div>
            <p className="text-[11px] text-[#111111]/70 text-center max-w-lg">
              {project.galleryImages[activeSlide].caption}
            </p>
          </div>
        )}

        {/* VARIANT 4: 3D Layered Creative & Poster Deck (Chai & Thali — 6 real creatives) */}
        {project.mockupType === 'creative-deck' && (
          <div className="relative w-full h-full flex flex-col items-center justify-center gap-3">
            <div className="relative w-full flex items-center justify-center gap-3 sm:gap-5">
              {/* Background Left Stacked Creative */}
              <div
                className="hidden sm:block w-[22%] aspect-square rounded-xl overflow-hidden border border-black/15 shadow-lg opacity-75 cursor-pointer transition-transform hover:scale-105"
                style={{ transform: 'perspective(900px) rotateY(14deg) scale(0.92)' }}
                onClick={() =>
                  setActiveSlide(
                    (activeSlide - 1 + project.galleryImages.length) %
                      project.galleryImages.length
                  )
                }
              >
                <img
                  src={
                    project.galleryImages[
                      (activeSlide - 1 + project.galleryImages.length) %
                        project.galleryImages.length
                    ].src
                  }
                  alt="Previous Chai & Thali creative"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Center Featured Creative Card */}
              <div
                className="relative w-[82%] sm:w-[52%] aspect-[4/3] rounded-2xl overflow-hidden border-2 border-black/15 shadow-[0_24px_60px_rgba(0,0,0,0.28)] bg-[#1c140d]"
                style={{ transform: 'perspective(1000px) rotateX(2deg)' }}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={project.galleryImages[activeSlide].src}
                    src={project.galleryImages[activeSlide].src}
                    alt={project.galleryImages[activeSlide].caption}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-[10px] text-white font-medium flex items-center gap-1.5">
                  <Layers className="w-3 h-3 text-[#F59E0B]" />
                  <span>
                    Creative {activeSlide + 1} / {project.galleryImages.length}
                  </span>
                </div>
              </div>

              {/* Background Right Stacked Creative */}
              <div
                className="hidden sm:block w-[22%] aspect-square rounded-xl overflow-hidden border border-black/15 shadow-lg opacity-75 cursor-pointer transition-transform hover:scale-105"
                style={{ transform: 'perspective(900px) rotateY(-14deg) scale(0.92)' }}
                onClick={() =>
                  setActiveSlide((activeSlide + 1) % project.galleryImages.length)
                }
              >
                <img
                  src={
                    project.galleryImages[
                      (activeSlide + 1) % project.galleryImages.length
                    ].src
                  }
                  alt="Next Chai & Thali creative"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous creative"
                onClick={() =>
                  setActiveSlide(
                    (activeSlide - 1 + project.galleryImages.length) %
                      project.galleryImages.length
                  )
                }
                className="w-8 h-8 rounded-full border border-black/20 flex items-center justify-center hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
              <span className="text-[11px] text-[#111111]/75 font-medium max-w-xs truncate">
                {project.galleryImages[activeSlide].caption}
              </span>
              <button
                type="button"
                aria-label="Next creative"
                onClick={() =>
                  setActiveSlide((activeSlide + 1) % project.galleryImages.length)
                }
                className="w-8 h-8 rounded-full border border-black/20 flex items-center justify-center hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Project Summary & Tools */}
      <div className="relative z-10 pt-3 border-t border-black/10 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <p className="text-xs sm:text-sm text-[#111111]/80 max-w-xl leading-relaxed">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5 shrink-0">
          {project.tools.slice(0, 4).map((tool) => (
            <span
              key={tool}
              className="px-2.5 py-1 rounded-full bg-black/[0.06] text-[11px] font-medium text-[#111111]/80"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </TiltCard>
  );
};
