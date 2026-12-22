import React from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import type { ChapterId } from '../data/lawsData';
import { BrandLogo } from './BrandLogo';

export type CategoryFilter = 'all' | ChapterId;
export type AppSection = 'scan' | 'principles' | 'interviews';
export type ThemeMode = 'light' | 'dark';

interface HeaderProps {
  activeSection: AppSection;
  theme: ThemeMode;
  onSelectSection: (section: AppSection) => void;
  onResetHome: () => void;
  onToggleTheme: () => void;
}

const HEADER_SECTIONS: {
  id: AppSection;
  label: string;
  mobileLabel: string;
}[] = [
  { id: 'scan', label: 'UX Scan', mobileLabel: 'Scan' },
  { id: 'principles', label: 'All Principles', mobileLabel: 'Principles' },
  { id: 'interviews', label: 'Interview Questions', mobileLabel: 'Interviews' },
];

export function Header({
  activeSection,
  theme,
  onSelectSection,
  onResetHome,
  onToggleTheme,
}: HeaderProps) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/70 dark:border-white/10 bg-white/75 dark:bg-[#0E1426]/78 backdrop-blur-lg transition-colors duration-200">
      <div className="mx-auto flex h-16 max-w-[1200px] lg:max-w-[1440px] xl:max-w-[1580px] items-center justify-between gap-3 sm:gap-8 px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Zone 1: Minimal Brand Mark & Single-line Wordmark */}
        <button
          type="button"
          onClick={onResetHome}
          aria-label="UX Principle"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0F131D] rounded-lg"
        >
          <BrandLogo className="text-lg sm:text-[21px]" />
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-1 sm:gap-5 text-xs sm:text-sm font-medium min-w-0"
        >
          {HEADER_SECTIONS.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onSelectSection(section.id)}
                className={`relative px-2 sm:px-2.5 py-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF] rounded ${
                  isActive
                    ? 'text-[#0D0E11] dark:text-white font-semibold'
                    : 'text-zinc-500 dark:text-slate-400 hover:text-[#0D0E11] dark:hover:text-white'
                }`}
              >
                <span className="sm:hidden">{section.mobileLabel}</span>
                <span className="hidden sm:inline">{section.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="headerSectionUnderline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-x-2 -bottom-[1px] h-[2px] rounded-full bg-[#2554FF] dark:bg-[#7A9AFF]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Light/Dark Theme Toggle */}
        <div className="flex items-center shrink-0">
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 sm:w-auto items-center justify-center gap-2 rounded-lg border border-zinc-200/90 dark:border-white/14 bg-white dark:bg-[#171C29] sm:px-3.5 text-xs font-semibold text-[#0D0E11] dark:text-slate-100 hover:border-zinc-300 dark:hover:border-white/25 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0F131D]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ opacity: 0, rotate: -35, scale: 0.75 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 35, scale: 0.75 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center"
              >
                {isDark ? (
                  <Sun className="h-3.5 w-3.5 text-amber-400" />
                ) : (
                  <Moon className="h-3.5 w-3.5 text-[#2554FF]" />
                )}
              </motion.span>
            </AnimatePresence>
            <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
          </motion.button>
        </div>
      </div>

      {/* Subtle reading progress hairline (hidden on idle scan view via zero scroll) */}
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
        className="h-[2px] w-full bg-[#2554FF] dark:bg-[#6C8CFF]"
        aria-hidden="true"
      />
    </header>
  );
}
