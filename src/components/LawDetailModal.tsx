import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ExternalLink,
  Check,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { CHAPTERS, UX_LAWS, type UxLaw } from '../data/lawsData';
import { WebsiteShowcase } from './demos/WebsiteShowcase';

interface LawDetailModalProps {
  law: UxLaw | null;
  isLearned: boolean;
  onClose: () => void;
  onToggleLearned: (lawId: string) => void;
  onNavigateLaw: (lawId: string) => void;
}

export function LawDetailModal({
  law,
  isLearned,
  onClose,
  onToggleLearned,
  onNavigateLaw,
}: LawDetailModalProps) {
  const [demoMode, setDemoMode] = useState<'good' | 'bad'>('good');

  useEffect(() => {
    setDemoMode('good');
  }, [law?.id]);

  useEffect(() => {
    if (!law) return;

    const currentIdx = UX_LAWS.findIndex((item) => item.id === law.id);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (
        e.key === 'ArrowRight' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        const next = UX_LAWS[(currentIdx + 1) % UX_LAWS.length];
        onNavigateLaw(next.id);
      } else if (
        e.key === 'ArrowLeft' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        const prev = UX_LAWS[(currentIdx - 1 + UX_LAWS.length) % UX_LAWS.length];
        onNavigateLaw(prev.id);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [law, onClose, onNavigateLaw]);

  const chapter = law ? CHAPTERS.find((c) => c.id === law.chapterId) : null;
  const currentIdx = law ? UX_LAWS.findIndex((item) => item.id === law.id) : 0;
  const prevLaw = UX_LAWS[(currentIdx - 1 + UX_LAWS.length) % UX_LAWS.length];
  const nextLaw = UX_LAWS[(currentIdx + 1) % UX_LAWS.length];

  return (
    <AnimatePresence>
      {law && (
        <div
          key="law-detail-overlay"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="law-modal-title"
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

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-zinc-200 dark:border-white/12 bg-white dark:bg-[#14161F] shadow-[0_32px_90px_-20px_rgba(13,14,17,0.45)]"
          >
            {/* Modal Top Bar */}
            <div className="flex items-start justify-between gap-4 border-b border-zinc-200/80 dark:border-white/10 px-5 py-4 sm:px-7">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="font-mono font-semibold text-[#2554FF] dark:text-[#7A9AFF] tabular-nums">
                    {law.number} / {UX_LAWS.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Chapter {chapter?.number}: {chapter?.navLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{law.origin}</span>
                </div>
                <h2
                  id="law-modal-title"
                  className="mt-1 font-display text-2xl font-bold tracking-[-0.025em] text-[#0D0E11] dark:text-white sm:text-3xl"
                >
                  {law.name}
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={law.websiteExample.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-white/12 bg-white dark:bg-[#1B1E29] px-3 py-2 text-xs font-semibold text-[#0D0E11] dark:text-zinc-100 hover:border-zinc-300 dark:hover:border-white/25 transition-colors whitespace-nowrap"
                >
                  Visit {law.websiteExample.domain}
                  <ExternalLink className="h-3.5 w-3.5 text-zinc-400" />
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close principle studio"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-white/12 text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/10 hover:text-[#0D0E11] dark:hover:text-white transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Two-Zone Sandbox Body */}
            <div className="grid flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12">
              {/* Left Zone (Interactive Website Stage — ~58%) */}
              <div className="flex flex-col justify-between bg-[#F6F6F4] dark:bg-[#0F1118] studio-dot-grid p-5 sm:p-7 lg:col-span-7 lg:border-r lg:border-zinc-200/80 dark:lg:border-white/10">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
                    <div>
                      <div className="text-xs font-semibold text-[#0D0E11] dark:text-white">
                        Interactive Site: {law.websiteExample.siteName}
                      </div>
                      <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                        {law.websiteExample.tryPrompt}
                      </div>
                    </div>

                    {/* Segmented Applied / Broken Mode Control */}
                    <div className="flex items-center gap-1 rounded-lg bg-zinc-200/80 dark:bg-white/10 p-1">
                      <button
                        type="button"
                        onClick={() => setDemoMode('good')}
                        className={`relative rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          demoMode === 'good'
                            ? 'text-white'
                            : 'text-zinc-600 dark:text-zinc-300 hover:text-[#0D0E11] dark:hover:text-white'
                        }`}
                      >
                        {demoMode === 'good' && (
                          <motion.span
                            layoutId="modalModeToggle"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-md bg-[#2554FF]"
                          />
                        )}
                        <span className="relative z-10">Applied UX</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setDemoMode('bad')}
                        className={`relative rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          demoMode === 'bad'
                            ? 'text-[#0D0E11]'
                            : 'text-zinc-600 dark:text-zinc-300 hover:text-[#0D0E11] dark:hover:text-white'
                        }`}
                      >
                        {demoMode === 'bad' && (
                          <motion.span
                            layoutId="modalModeToggle"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-md bg-amber-400"
                          />
                        )}
                        <span className="relative z-10">Broken UX</span>
                      </button>
                    </div>
                  </div>

                  {/* Live Interactive Browser Showcase */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${law.id}-${demoMode}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <WebsiteShowcase
                        lawId={law.id}
                        domain={law.websiteExample.domain}
                        mode={demoMode}
                        size="interactive"
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Dual-Coded Comparison Callout */}
                  <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-zinc-200/90 dark:border-white/10 bg-white dark:bg-[#171A24] p-3.5 text-xs leading-relaxed">
                    {demoMode === 'good' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2554FF] dark:text-[#7A9AFF]" />
                    ) : (
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                    )}
                    <div>
                      <span className="font-semibold text-[#0D0E11] dark:text-white">
                        {demoMode === 'good' ? 'Why it works: ' : 'Where friction happens: '}
                      </span>
                      <span className="text-zinc-600 dark:text-zinc-300">
                        {demoMode === 'good'
                          ? law.websiteExample.afterCaption
                          : law.websiteExample.beforeCaption}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Real-World Site Breakdown */}
                <div className="mt-6 border-t border-zinc-200/80 dark:border-white/10 pt-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xs font-semibold text-[#0D0E11] dark:text-white">
                      How {law.websiteExample.siteName} applies {law.name}
                    </h3>
                    <a
                      href={law.websiteExample.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#2554FF] dark:text-[#7A9AFF] hover:underline sm:hidden"
                    >
                      Open site
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 dark:tracking-[0.01em]">
                    {law.websiteExample.whatToNotice}
                  </p>
                </div>
              </div>

              {/* Right Zone (Beginner's Concept Deck — ~42%) */}
              <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-5 space-y-6 bg-white dark:bg-[#14161F]">
                <div className="space-y-6">
                  <div>
                    <h3 className="font-mono text-[11px] font-medium text-zinc-400 dark:text-zinc-500">
                      In Plain English
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#0D0E11] dark:text-zinc-100 dark:tracking-[0.01em]">
                      {law.plainEnglish}
                    </p>
                  </div>

                  <div className="border-t border-zinc-100 dark:border-white/8 pt-5">
                    <h3 className="font-mono text-[11px] font-medium text-zinc-400 dark:text-zinc-500">
                      Why Your Brain Works This Way
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 dark:tracking-[0.01em]">
                      {law.whyItWorks}
                    </p>
                  </div>

                  <div className="border-t border-zinc-100 dark:border-white/8 pt-5">
                    <h3 className="font-mono text-[11px] font-medium text-zinc-400 dark:text-zinc-500">
                      3 Practical Takeaways
                    </h3>
                    <ol className="mt-3 space-y-3">
                      {law.tips.map((tip, i) => (
                        <li
                          key={tip}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-200 dark:tracking-[0.01em]"
                        >
                          <span className="mt-0.5 font-mono text-xs font-semibold text-[#2554FF] dark:text-[#7A9AFF] tabular-nums shrink-0">
                            0{i + 1}.
                          </span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200/80 dark:border-white/10 bg-white dark:bg-[#14161F] px-5 py-3.5 sm:px-7">
              <button
                type="button"
                onClick={() => onToggleLearned(law.id)}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isLearned
                    ? 'bg-[#2554FF] text-white hover:bg-[#1B44DC]'
                    : 'border border-zinc-300 dark:border-white/15 bg-white dark:bg-[#1B1E29] text-[#0D0E11] dark:text-zinc-100 hover:border-zinc-400 dark:hover:border-white/25'
                }`}
              >
                <Check className="h-3.5 w-3.5" />
                {isLearned ? 'Marked as Read' : 'Mark as Read'}
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onNavigateLaw(prevLaw.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-white/12 px-3 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-white/25 hover:text-[#0D0E11] dark:hover:text-white transition-colors whitespace-nowrap"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{prevLaw.name}</span>
                  <span className="sm:hidden">Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateLaw(nextLaw.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0D0E11] dark:bg-white px-3.5 py-2 text-xs font-semibold text-white dark:text-[#0D0E11] hover:bg-[#2554FF] dark:hover:bg-[#7A9AFF] dark:hover:text-[#0D0E11] transition-colors whitespace-nowrap"
                >
                  <span className="hidden sm:inline">Next: {nextLaw.name}</span>
                  <span className="sm:hidden">Next</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
