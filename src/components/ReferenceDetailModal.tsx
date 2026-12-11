import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import {
  FOUNDATIONAL_PILLARS,
  type FoundationalPillar,
} from '../data/foundationalData';
import { AI_CATEGORIES, AI_TOPICS, type AiTopic } from '../data/humanAiData';
import { UX_LAWS } from '../data/lawsData';
import { AiTopicVisual, PillarVisual } from './ReferenceVisuals';

export type ActiveReferenceItem =
  | { kind: 'pillar'; item: FoundationalPillar }
  | { kind: 'ai'; item: AiTopic }
  | null;

interface ReferenceDetailModalProps {
  activeItem: ActiveReferenceItem;
  isDark: boolean;
  isLearned: boolean;
  onClose: () => void;
  onToggleLearned: (storageId: string) => void;
  onNavigatePillar: (pillarId: string) => void;
  onNavigateAiTopic: (topicId: string) => void;
  onOpenLaw: (lawId: string) => void;
}

export function ReferenceDetailModal({
  activeItem,
  isDark,
  isLearned,
  onClose,
  onToggleLearned,
  onNavigatePillar,
  onNavigateAiTopic,
  onOpenLaw,
}: ReferenceDetailModalProps) {
  useEffect(() => {
    if (!activeItem) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }

      if (activeItem.kind === 'pillar') {
        const idx = FOUNDATIONAL_PILLARS.findIndex(
          (p) => p.id === activeItem.item.id
        );
        if (e.key === 'ArrowRight') {
          onNavigatePillar(
            FOUNDATIONAL_PILLARS[(idx + 1) % FOUNDATIONAL_PILLARS.length].id
          );
        } else if (e.key === 'ArrowLeft') {
          onNavigatePillar(
            FOUNDATIONAL_PILLARS[
              (idx - 1 + FOUNDATIONAL_PILLARS.length) %
                FOUNDATIONAL_PILLARS.length
            ].id
          );
        }
      } else {
        const idx = AI_TOPICS.findIndex((t) => t.id === activeItem.item.id);
        if (e.key === 'ArrowRight') {
          onNavigateAiTopic(AI_TOPICS[(idx + 1) % AI_TOPICS.length].id);
        } else if (e.key === 'ArrowLeft') {
          onNavigateAiTopic(
            AI_TOPICS[(idx - 1 + AI_TOPICS.length) % AI_TOPICS.length].id
          );
        }
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeItem, onClose, onNavigatePillar, onNavigateAiTopic]);

  const storageId = activeItem
    ? activeItem.kind === 'pillar'
      ? `pillar:${activeItem.item.id}`
      : `ai:${activeItem.item.id}`
    : '';

  const aiCategory =
    activeItem?.kind === 'ai'
      ? AI_CATEGORIES.find((c) => c.id === activeItem.item.categoryId) ??
        AI_CATEGORIES[0]
      : null;

  const relatedLaws = activeItem
    ? activeItem.item.relatedLawIds
        .map((id) => UX_LAWS.find((l) => l.id === id))
        .filter((l): l is (typeof UX_LAWS)[number] => Boolean(l))
    : [];

  let prevLabel = '';
  let nextLabel = '';
  let handlePrev = () => {};
  let handleNext = () => {};

  if (activeItem?.kind === 'pillar') {
    const idx = FOUNDATIONAL_PILLARS.findIndex(
      (p) => p.id === activeItem.item.id
    );
    const prev =
      FOUNDATIONAL_PILLARS[
        (idx - 1 + FOUNDATIONAL_PILLARS.length) % FOUNDATIONAL_PILLARS.length
      ];
    const next =
      FOUNDATIONAL_PILLARS[(idx + 1) % FOUNDATIONAL_PILLARS.length];
    prevLabel = prev.name;
    nextLabel = next.name;
    handlePrev = () => onNavigatePillar(prev.id);
    handleNext = () => onNavigatePillar(next.id);
  } else if (activeItem?.kind === 'ai') {
    const idx = AI_TOPICS.findIndex((t) => t.id === activeItem.item.id);
    const prev = AI_TOPICS[(idx - 1 + AI_TOPICS.length) % AI_TOPICS.length];
    const next = AI_TOPICS[(idx + 1) % AI_TOPICS.length];
    prevLabel = prev.name;
    nextLabel = next.name;
    handlePrev = () => onNavigateAiTopic(prev.id);
    handleNext = () => onNavigateAiTopic(next.id);
  }

  return (
    <AnimatePresence>
      {activeItem && (
        <div
          key="reference-detail-overlay"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reference-modal-title"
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
            className="relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-zinc-200 dark:border-white/12 bg-white dark:bg-[#14161F] shadow-[0_32px_90px_-20px_rgba(13,14,17,0.45)]"
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-zinc-200/80 dark:border-white/10 px-5 py-4 sm:px-7">
              <div className="flex items-center gap-2.5 text-xs text-zinc-500 dark:text-zinc-400 min-w-0">
                <span className="font-mono font-semibold text-[#0D0E11] dark:text-white tabular-nums">
                  {activeItem.kind === 'pillar'
                    ? activeItem.item.number
                    : `AI-${activeItem.item.number}`}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate font-medium">
                  {activeItem.kind === 'pillar'
                    ? 'Foundational UX Pillar'
                    : `Human–AI · ${aiCategory?.name}`}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleLearned(storageId)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF] ${
                    isLearned
                      ? 'border-[#2554FF]/30 bg-[#2554FF]/10 text-[#2554FF] dark:border-[#7A9AFF]/40 dark:bg-[#7A9AFF]/15 dark:text-[#96B0FF]'
                      : 'border-zinc-200 dark:border-white/15 bg-white dark:bg-white/5 text-zinc-700 dark:text-zinc-200 hover:border-zinc-300 dark:hover:border-white/25'
                  }`}
                >
                  <Check className="h-3.5 w-3.5" />
                  {isLearned ? 'Read' : 'Mark as Read'}
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close detail dialog"
                  className="rounded-lg border border-zinc-200 dark:border-white/15 p-1.5 text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/10 hover:text-[#0D0E11] dark:hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-5 py-6 sm:px-7 sm:py-7 space-y-6">
              {/* Visual Header + Title */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
                <div className="md:col-span-5">
                  {activeItem.kind === 'pillar' ? (
                    <PillarVisual
                      pillarId={activeItem.item.id}
                      isDark={isDark}
                    />
                  ) : (
                    aiCategory && (
                      <AiTopicVisual
                        category={aiCategory}
                        variantIndex={Number(activeItem.item.number) - 1}
                        isDark={isDark}
                      />
                    )
                  )}
                </div>

                <div className="md:col-span-7">
                  <h2
                    id="reference-modal-title"
                    className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#0D0E11] dark:text-white"
                  >
                    {activeItem.item.name}
                  </h2>
                  <p className="mt-2 text-base font-medium leading-relaxed text-zinc-700 dark:text-zinc-200">
                    {activeItem.item.oneLiner}
                  </p>
                  {activeItem.kind === 'pillar' ? (
                    <div className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
                      Real-world benchmark:{' '}
                      <span className="font-semibold text-[#0D0E11] dark:text-zinc-100">
                        {activeItem.item.benchmarkProduct}
                      </span>
                    </div>
                  ) : (
                    aiCategory && (
                      <div className="mt-3 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400 italic">
                        “{aiCategory.thesis}”
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* Plain English & Why It Matters */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-zinc-200/80 dark:border-white/10 bg-zinc-50/70 dark:bg-white/[0.03] p-4 sm:p-5">
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    In Plain English
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {activeItem.item.plainEnglish}
                  </p>
                </div>

                <div className="rounded-xl border border-zinc-200/80 dark:border-white/10 bg-zinc-50/70 dark:bg-white/[0.03] p-4 sm:p-5">
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Why It Matters
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {activeItem.item.whyItMatters}
                  </p>
                </div>
              </div>

              {/* Applied vs Anti-Pattern */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-emerald-200/80 dark:border-emerald-500/25 bg-emerald-50/60 dark:bg-emerald-500/[0.07] p-4 sm:p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>Design Pattern (Do)</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-emerald-950/90 dark:text-emerald-100/90">
                    {activeItem.kind === 'pillar'
                      ? activeItem.item.doExample
                      : activeItem.item.doPattern}
                  </p>
                </div>

                <div className="rounded-xl border border-rose-200/80 dark:border-rose-500/25 bg-rose-50/60 dark:bg-rose-500/[0.07] p-4 sm:p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-rose-800 dark:text-rose-300">
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    <span>Pitfall to Avoid (Don’t)</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-rose-950/90 dark:text-rose-100/90">
                    {activeItem.kind === 'pillar'
                      ? activeItem.item.dontExample
                      : activeItem.item.dontPattern}
                  </p>
                </div>
              </div>

              {/* Practical Takeaways */}
              <div className="rounded-xl border border-zinc-200/80 dark:border-white/10 bg-white dark:bg-white/[0.02] p-4 sm:p-5">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Practical Checklist
                </div>
                <ol className="mt-3 space-y-2.5">
                  {(activeItem.kind === 'pillar'
                    ? activeItem.item.practices
                    : activeItem.item.takeaways
                  ).map((tip, idx) => (
                    <li
                      key={tip}
                      className="flex items-start gap-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
                    >
                      <span className="mt-0.5 font-mono text-xs font-semibold text-[#2554FF] dark:text-[#7A9AFF] tabular-nums shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Clickable Related UX Laws */}
              {relatedLaws.length > 0 && (
                <div>
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Connected UX Laws
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {relatedLaws.map((law) => (
                      <button
                        key={law.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenLaw(law.id);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/90 dark:border-white/12 bg-zinc-50/90 dark:bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-[#0D0E11] dark:text-zinc-100 hover:border-[#2554FF]/40 dark:hover:border-[#7A9AFF]/50 hover:text-[#2554FF] dark:hover:text-[#86A4FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF]"
                      >
                        <span className="font-mono text-[10px] text-zinc-400 tabular-nums">
                          {law.number}
                        </span>
                        <span>{law.name}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer Prev / Next Navigation */}
            <div className="flex items-center justify-between gap-3 border-t border-zinc-200/80 dark:border-white/10 bg-zinc-50/80 dark:bg-[#10121B] px-5 py-3.5 sm:px-7">
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/60 dark:hover:bg-white/10 hover:text-[#0D0E11] dark:hover:text-white transition-colors min-w-0"
              >
                <ChevronLeft className="h-4 w-4 shrink-0" />
                <span className="truncate max-w-[140px] sm:max-w-[240px]">
                  {prevLabel}
                </span>
              </button>

              <span className="hidden sm:inline font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                ← / → keys to navigate
              </span>

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/60 dark:hover:bg-white/10 hover:text-[#0D0E11] dark:hover:text-white transition-colors min-w-0"
              >
                <span className="truncate max-w-[140px] sm:max-w-[240px]">
                  {nextLabel}
                </span>
                <ChevronRight className="h-4 w-4 shrink-0" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
