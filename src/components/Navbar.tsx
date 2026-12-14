import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PillButton } from './ui/PillButton';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenContact: () => void;
}

const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenContact,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      if (y > 140 && y > lastY + 5) {
        setHidden(true);
      } else if (y < lastY - 6 || y <= 80) {
        setHidden(false);
      }
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[90] px-5 sm:px-8 lg:px-[4vw] py-4 lg:py-[1.5vw] transition-all duration-500 ${
          hidden && !mobileOpen ? '-translate-y-full' : 'translate-y-0'
        } ${
          scrolled
            ? 'bg-gradient-to-b from-black/75 to-black/35 backdrop-blur-lg'
            : 'bg-transparent'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Left Wordmark (Elena Voss split-tone style) */}
          <button
            type="button"
            onClick={() => handleLinkClick('hero')}
            className="flex items-center gap-1.5 text-base sm:text-lg lg:text-[1.25vw] font-medium tracking-[0.14em] uppercase cursor-pointer group"
          >
            <span className="text-white transition-colors group-hover:text-[#F16B0D]">
              SHREYANSH
            </span>
            <span className="text-white/45 transition-colors group-hover:text-white/80">
              ARORA
            </span>
          </button>

          {/* Weightless Minimal Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`relative text-[14px] tracking-tight transition-colors duration-300 cursor-pointer flex items-center gap-1.5 ${
                    isActive ? 'text-white font-medium' : 'text-white/65 hover:text-white'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                      isActive ? 'bg-white scale-100' : 'bg-transparent scale-0'
                    }`}
                  />
                  <span className="under-multi">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right White Pill CTA (Exact Elena Voss proportions) */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <PillButton
                label="Get in Touch"
                variant="white"
                onClick={onOpenContact}
                className="!h-[44px] lg:!h-[3.4vw] !px-6 lg:!px-[1.9vw] !py-0 !text-xs sm:!text-sm lg:!text-[1.05vw] border border-white/20"
              />
            </div>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden w-11 h-11 rounded-full bg-white/10 border border-white/20 backdrop-blur-md flex items-center justify-center text-white hover:border-[#F16B0D] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[85] bg-[#070707]/95 backdrop-blur-2xl flex flex-col justify-between px-6 pt-28 pb-10 lg:hidden"
          >
            <nav className="flex flex-col gap-5">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ y: 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.08 + idx * 0.05, duration: 0.5 }}
                    onClick={() => handleLinkClick(item.id)}
                    className={`text-left text-4xl sm:text-5xl font-normal tracking-tight flex items-center gap-4 ${
                      isActive ? 'text-[#F16B0D]' : 'text-white'
                    }`}
                  >
                    <span className="text-sm font-mono text-white/35">0{idx + 1}</span>
                    <span>{item.label}</span>
                  </motion.button>
                );
              })}
            </nav>

            <div className="pt-8 border-t border-white/15 flex flex-col gap-4">
              <p className="text-sm text-white/60">
                Digital Marketer, UI/UX Designer &amp; Web Developer — BBA Artificial Intelligence.
              </p>
              <PillButton
                label="Get in Touch"
                variant="gradient"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenContact();
                }}
                className="w-full"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
