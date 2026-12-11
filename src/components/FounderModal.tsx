import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ExternalLink, Instagram, Layers, Sparkles, Compass, X } from 'lucide-react';

const FOUNDER_FOCUS_AREAS = [
  {
    icon: Compass,
    title: 'Product & Interaction Craft',
    detail:
      'Turning complex workflows into clear, calm digital products rooted in real user psychology and everyday ergonomics.',
  },
  {
    icon: Layers,
    title: 'Scalable Design Systems',
    detail:
      'Building consistent, accessible interface architectures and token systems that keep web and mobile teams shipping cleanly.',
  },
  {
    icon: Sparkles,
    title: 'Practical UX Education',
    detail:
      'Making cognitive laws, foundational pillars, Human–AI patterns, and interview prep visual, approachable, and hands-on.',
  },
];

interface FounderModalProps {
  open: boolean;
  onClose: () => void;
}

export function FounderModal({ open, onClose }: FounderModalProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          key="founder-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="founder-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0D0E11]/60 dark:bg-black/75 backdrop-blur-[4px]"
          />

          {/* Modal Sheet */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-zinc-200 dark:border-white/12 bg-white dark:bg-[#141824] shadow-[0_32px_90px_-20px_rgba(13,14,17,0.45)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-zinc-200/80 dark:border-white/10 px-5 py-4 sm:px-7">
              <div>
                <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-slate-400">
                  <span className="font-mono font-semibold text-[#0E7C61] dark:text-[#34D399]">
                    Founder
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>UX Principle</span>
                </div>
                <h2
                  id="founder-modal-title"
                  className="mt-1 font-display text-2xl font-bold tracking-[-0.025em] text-[#0D0E11] dark:text-white"
                >
                  Anoop Brown
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close founder profile"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-white/12 text-zinc-500 dark:text-slate-400 hover:bg-zinc-100 dark:hover:bg-white/10 hover:text-[#0D0E11] dark:hover:text-white transition-colors shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-7">
              {/* Profile Split */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-center">
                <div className="sm:col-span-4">
                  <div className="mx-auto aspect-square max-w-[205px] overflow-hidden rounded-2xl border border-zinc-200/80 dark:border-white/12 bg-gradient-to-br from-[#DCE4FF] to-[#F6F1E7] dark:from-[#1D2847] dark:to-[#181D2B] shadow-sm">
                    {portraitFailed ? (
                      <div className="flex h-full w-full items-center justify-center font-display text-3xl font-bold text-[#2554FF] dark:text-[#7A9AFF]">
                        AB
                      </div>
                    ) : (
                      <img
                        src="/src/assets/images/anoop_brown_founder_1796993988758.jpg"
                        alt="Editorial portrait of founder Anoop Brown holding a wireframe tablet"
                        referrerPolicy="no-referrer"
                        onError={() => setPortraitFailed(true)}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                </div>

                <div className="sm:col-span-8 space-y-3">
                  <div className="text-xs font-mono text-zinc-500 dark:text-slate-400">
                    Founder, UX Principle · Working Senior UI/UX Designer
                  </div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-[#0D0E11] dark:text-white">
                    Designing Clear, Human-First Digital Experiences
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-slate-300 dark:tracking-[0.01em]">
                    Anoop Brown is a working Senior UI/UX Designer and the founder of <strong>UX Principle</strong>. He focuses on translating cognitive psychology, foundational usability pillars, and Human–AI interaction patterns into clean, intuitive products.
                  </p>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-slate-300 dark:tracking-[0.01em]">
                    He created this interactive library to help designers, builders, and aspiring product designers learn core UX principles through live visual examples and practical interview prep.
                  </p>

                  <div className="pt-1.5">
                    <a
                      href="https://www.instagram.com/anoopbrown/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#0D0E11] dark:bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-white dark:text-[#0D0E11] hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF]"
                    >
                      <Instagram className="h-4 w-4" aria-hidden="true" />
                      <span>Follow @anoopbrown on Instagram</span>
                      <ExternalLink className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Focus Areas Card */}
              <div className="rounded-2xl border border-zinc-200/90 dark:border-white/12 bg-gradient-to-br from-[#F4F7FF] via-white to-[#F7F5EE] dark:from-[#182036] dark:via-[#151A28] dark:to-[#131924] p-5 sm:p-6">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2554FF] dark:text-[#86A4FF]">
                  Craft & Focus Areas
                </div>
                <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3">
                  {FOUNDER_FOCUS_AREAS.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Icon
                            className="h-4 w-4 text-[#2554FF] dark:text-[#86A4FF] shrink-0"
                            aria-hidden="true"
                          />
                          <span className="font-mono text-[11px] font-semibold text-[#0D0E11] dark:text-white">
                            0{idx + 1}. {item.title}
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-zinc-600 dark:text-slate-300">
                          {item.detail}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Quiet Social Strip */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200/80 dark:border-white/10 bg-[#F7F7F5] dark:bg-[#10141F] px-4 py-3.5 text-xs">
                <span className="text-zinc-600 dark:text-slate-300">
                  Connect with <strong>Anoop Brown</strong> for UI/UX breakdowns, design notes, and updates.
                </span>
                <a
                  href="https://www.instagram.com/anoopbrown/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#2554FF] dark:text-[#86A4FF] hover:underline whitespace-nowrap"
                >
                  <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>instagram.com/anoopbrown</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
