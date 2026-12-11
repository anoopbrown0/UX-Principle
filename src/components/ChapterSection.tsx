import React from 'react';
import { motion } from 'motion/react';
import type { Chapter, UxLaw } from '../data/lawsData';
import { LawCard } from './LawCard';
import { ChapterEmblem } from './ChapterEmblem';

interface ChapterSectionProps {
  chapter: Chapter;
  laws: UxLaw[];
  learnedIds: string[];
  isDark: boolean;
  onOpenLaw: (lawId: string) => void;
}

export function ChapterSection({
  chapter,
  laws,
  learnedIds,
  isDark,
  onOpenLaw,
}: ChapterSectionProps) {
  if (laws.length === 0) return null;

  return (
    <motion.section
      key={chapter.id}
      id={`chapter-${chapter.id}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="py-10 sm:py-14"
    >
      {/* Crisp Section Header */}
      <div className="mb-7 flex flex-col gap-2 border-b border-zinc-200/80 dark:border-white/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-start gap-3.5">
          <ChapterEmblem chapterId={chapter.id} dark={isDark} className="mt-0.5 h-7 w-7 shrink-0" />
          <div>
            <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
              <span className="font-mono font-semibold text-[#0D0E11] dark:text-zinc-100 tabular-nums">
                {chapter.number}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{laws.length} Principles</span>
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-[-0.025em] text-[#0D0E11] dark:text-white sm:text-3xl">
              {chapter.title}
            </h2>
          </div>
        </div>

        <p className="max-w-md text-sm text-zinc-500 dark:text-zinc-400 sm:text-right">
          {chapter.beginnerNote}
        </p>
      </div>

      {/* Clean, Balanced 3-Column Poster Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7 xl:gap-8">
        {laws.map((law, index) => (
          <LawCard
            key={law.id}
            law={law}
            isLearned={learnedIds.includes(law.id)}
            isDark={isDark}
            index={index}
            onOpen={onOpenLaw}
          />
        ))}
      </div>
    </motion.section>
  );
}
