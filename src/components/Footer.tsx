import React from 'react';
import type { AppSection } from './Header';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  compact?: boolean;
  onSelectSection: (section: AppSection) => void;
  onOpenFounder?: () => void;
}

export function Footer({
  compact = false,
  onSelectSection,
  onOpenFounder,
}: FooterProps) {
  const creditContent = onOpenFounder ? (
    <button
      type="button"
      onClick={onOpenFounder}
      className="font-medium text-zinc-600 dark:text-slate-300 hover:text-[#2554FF] dark:hover:text-[#86A4FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF] rounded"
    >
      Anoop Brown
    </button>
  ) : (
    <span className="font-medium text-zinc-600 dark:text-slate-300">
      Anoop Brown
    </span>
  );

  if (compact) {
    return (
      <footer className="py-6 text-center sm:text-left text-xs leading-relaxed text-zinc-500 dark:text-slate-400">
        <div className="mx-auto flex max-w-[1200px] lg:max-w-[1440px] xl:max-w-[1580px] flex-col gap-1 px-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6 lg:px-10 xl:px-12">
          <p>© 2027 UX Principle. All rights reserved.</p>
          <p>Designed &amp; built by {creditContent}</p>
        </div>
      </footer>
    );
  }

  return (
    <footer className="border-t border-zinc-200/70 dark:border-white/10 bg-white/65 dark:bg-[#0D1324]/75 backdrop-blur-md py-12 transition-colors duration-200">
      <div className="mx-auto max-w-[1200px] lg:max-w-[1440px] xl:max-w-[1580px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-md">
            <div aria-label="UX Principle" className="inline-flex items-center">
              <BrandLogo className="text-xl" />
            </div>
            <p className="mt-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
              An interactive guide to UX principles, 30 psychology-backed UX laws, 39 Human–AI interaction patterns, and live page audits.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-zinc-600 dark:text-zinc-400">
            <button
              type="button"
              onClick={() => onSelectSection('scan')}
              className="hover:text-[#2554FF] dark:hover:text-[#7A9AFF] transition-colors whitespace-nowrap"
            >
              UX Scan
            </button>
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

        <div className="mt-10 flex flex-col gap-1 border-t border-zinc-200/60 dark:border-white/8 pt-6 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <p>© 2027 UX Principle. All rights reserved.</p>
          <p>Designed &amp; built by {creditContent}</p>
        </div>
      </div>
    </footer>
  );
}
