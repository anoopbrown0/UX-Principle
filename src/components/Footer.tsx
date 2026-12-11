import React from 'react';
import type { AppSection } from './Header';

interface FooterProps {
  learnedCount: number;
  totalCount: number;
  onSelectSection: (section: AppSection) => void;
  onResetProgress: () => void;
}

export function Footer({
  learnedCount,
  totalCount,
  onSelectSection,
  onResetProgress,
}: FooterProps) {
  return (
    <footer className="border-t border-zinc-200/70 dark:border-white/10 bg-white/65 dark:bg-[#0D1324]/75 backdrop-blur-md py-14 transition-colors duration-200">
      <div className="mx-auto max-w-[1200px] lg:max-w-[1440px] xl:max-w-[1580px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-md">
            <div className="font-display text-lg font-bold tracking-[-0.03em] text-[#0D0E11] dark:text-white">
              UX Principle
            </div>
            <p className="mt-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
              An interactive visual guide to 7 foundational UX pillars, 30 psychology-backed UX laws, 39 Human–AI interaction principles, and product design interview practice.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-zinc-600 dark:text-zinc-400">
            <button
              type="button"
              onClick={() => onSelectSection('principles')}
              className="hover:text-[#2554FF] dark:hover:text-[#7A9AFF] transition-colors whitespace-nowrap"
            >
              All Principles
            </button>
            <button
              type="button"
              onClick={() => onSelectSection('interviews')}
              className="hover:text-[#2554FF] dark:hover:text-[#7A9AFF] transition-colors whitespace-nowrap"
            >
              Interview Questions
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-100 dark:border-white/8 pt-6 text-xs text-zinc-500 dark:text-zinc-400">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium text-[#0D0E11] dark:text-zinc-200">
              UX Principle
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-mono tabular-nums">
              Explored: {learnedCount} / {totalCount}
            </span>
            {learnedCount > 0 && (
              <button
                type="button"
                onClick={onResetProgress}
                className="text-zinc-500 dark:text-zinc-400 hover:text-[#0D0E11] dark:hover:text-white underline underline-offset-2 transition-colors"
              >
                Reset progress
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
