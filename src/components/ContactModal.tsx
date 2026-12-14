import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Copy, X } from 'lucide-react';
import { PillButton } from './ui/PillButton';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ open, onClose }) => {
  const [name, setName] = useState('');
  const [projectType, setProjectType] = useState('Website Design & Development');
  const [message, setMessage] = useState('');
  const [briefReady, setBriefReady] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setBriefReady(true);
  };

  const formattedBrief = `Project Inquiry for Shreyansh Arora\nFrom: ${name}\nFocus: ${projectType}\nMessage: ${message}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const resetForm = () => {
    setBriefReady(false);
    setName('');
    setMessage('');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[130] bg-black/70 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl rounded-3xl bg-[#111111]/95 border border-white/15 backdrop-blur-2xl p-6 sm:p-10 lg:p-12 text-white shadow-[0_40px_120px_rgba(0,0,0,0.8)] overflow-hidden"
          >
            {/* Top-right rotating gradient close button */}
            <button
              type="button"
              aria-label="Close contact dialog"
              onClick={onClose}
              className="group absolute top-5 right-5 sm:top-7 sm:right-7 w-11 h-11 rounded-full accent-gradient flex items-center justify-center text-white cursor-pointer"
            >
              <X className="w-5 h-5 transition-transform duration-500 group-hover:rotate-90" />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Column */}
              <div className="lg:col-span-5 space-y-4">
                <p className="text-xs uppercase tracking-[0.22em] text-[#F16B0D]">
                  Start a Conversation
                </p>
                <h2 className="text-4xl sm:text-5xl font-normal tracking-tight text-white">
                  Get in Touch
                </h2>
                <p className="text-base text-white/70 leading-relaxed">
                  Have a website build, UI/UX concept, social media creative direction, or digital collaboration in mind? Prepare your project brief below.
                </p>
                <div className="pt-2 space-y-2 text-xs text-white/55">
                  <p>• Website Design &amp; Development</p>
                  <p>• UI/UX &amp; Portfolio Experiences</p>
                  <p>• Social Media &amp; Brand Creatives</p>
                </div>
              </div>

              {/* Right Column Form / Summary */}
              <div className="lg:col-span-7">
                {!briefReady ? (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-white/60 mb-1.5 ml-3">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your name"
                        className="w-full rounded-full bg-white/10 border border-white/15 focus:border-[#F16B0D] outline-none px-5 py-3.5 text-sm text-white placeholder:text-white/40 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-white/60 mb-1.5 ml-3">
                        Project Scope
                      </label>
                      <select
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        className="w-full rounded-full bg-[#1c1c1c] border border-white/15 focus:border-[#F16B0D] outline-none px-5 py-3.5 text-sm text-white transition-colors"
                      >
                        <option>Website Design &amp; Development</option>
                        <option>Personal Portfolio Website</option>
                        <option>UI/UX Design</option>
                        <option>Social Media &amp; Creative Design</option>
                        <option>Market Research / Collaboration</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-white/60 mb-1.5 ml-3">
                        Your Message *
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share your idea, timeline, or goals..."
                        className="w-full rounded-3xl bg-white/10 border border-white/15 focus:border-[#F16B0D] outline-none px-5 py-3.5 text-sm text-white placeholder:text-white/40 transition-colors resize-none"
                      />
                    </div>

                    <div className="pt-2 flex items-center justify-end">
                      <PillButton
                        type="submit"
                        label="Prepare Inquiry"
                        variant="gradient"
                      />
                    </div>
                  </form>
                ) : (
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/15 space-y-4">
                    <div className="flex items-center gap-2 text-[#F16B0D] text-xs uppercase tracking-widest">
                      <Check className="w-4 h-4" />
                      <span>Project Brief Ready</span>
                    </div>
                    <pre className="whitespace-pre-wrap text-sm text-white/85 font-sans bg-black/40 p-4 rounded-xl border border-white/10">
                      {formattedBrief}
                    </pre>
                    <p className="text-xs text-white/55">
                      Copy your formatted brief below to share directly through your preferred channel.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full accent-gradient text-white text-xs font-medium cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Copied to Clipboard</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Brief</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={resetForm}
                        className="px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-xs text-white cursor-pointer"
                      >
                        Edit Inquiry
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
