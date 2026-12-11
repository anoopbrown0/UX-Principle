import React from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import type { ChapterId } from '../data/lawsData';

export type CategoryFilter = 'all' | ChapterId;
export type AppSection = 'principles' | 'interviews';
export type ThemeMode = 'light' | 'dark';

interface HeaderProps {
  activeSection: AppSection;
  theme: ThemeMode;
  onSelectSection: (section: AppSection) => void;
  onResetHome: () => void;
  onToggleTheme: () => void;
}

const HEADER_SECTIONS: { id: AppSection; label: string }[] = [
  { id: 'principles', label: 'All Principles' },
  { id: 'interviews', label: 'Interview Questions' },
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
    <header className="sticky top-0 z-40 border-b border-zinc-200/70 dark:border-white/10 bg-white/70 dark:bg-[#0E1426]/72 backdrop-blur-lg transition-colors duration-200">
      <div className="mx-auto flex h-16 max-w-[1200px] lg:max-w-[1440px] xl:max-w-[1580px] items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={onResetHome}
          className="font-display text-lg font-bold tracking-[-0.03em] text-[#0D0E11] dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0F131D] rounded"
        >
          UX Principle
        </button>

        {/* Zone 2 & 3: Navigation links (desktop) / Toggle switch (mobile) & Theme Toggle separated by crisp vertical dividers */}
        <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
          {/* Mobile View: Compact Toggle Switch between All Principles and Interview Questions */}
          <button
            type="button"
            role="switch"
            aria-checked={activeSection === 'interviews'}
            aria-label={
              activeSection === 'interviews'
                ? 'Switch to All Principles'
                : 'Switch to Interview Questions'
            }
            onClick={() =>
              onSelectSection(
                activeSection === 'principles' ? 'interviews' : 'principles'
              )
            }
            className="inline-flex sm:hidden items-center gap-2 rounded-full border border-[#0D0E11]/15 dark:border-white/15 bg-white/90 dark:bg-[#171C29] px-2.5 py-1.5 text-[11px] font-semibold text-[#0D0E11] dark:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF]"
          >
            <span
              aria-hidden="true"
              className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors ${
                activeSection === 'interviews'
                  ? 'bg-[#0D0E11] dark:bg-white'
                  : 'bg-zinc-300 dark:bg-white/25'
              }`}
            >
              <motion.span
                layout
                transition={{ type: 'spring', stiffness: 520, damping: 34 }}
                className={`h-3 w-3 rounded-full shadow-xs ${
                  activeSection === 'interviews'
                    ? 'ml-3.5 bg-white dark:bg-[#0D0E11]'
                    : 'ml-0.5 bg-white dark:bg-white'
                }`}
              />
            </span>
            <span>
              {activeSection === 'interviews' ? 'Interviews' : 'Principles'}
            </span>
          </button>

          {/* Desktop View: Two clean single-line section links with vertical black divider */}
          <nav
            aria-label="Primary navigation"
            className="hidden sm:flex items-center gap-3.5 text-sm font-medium"
          >
            {HEADER_SECTIONS.map((section, index) => {
              const isActive = activeSection === section.id;
              return (
                <React.Fragment key={section.id}>
                  {index > 0 && (
                    <span
                      aria-hidden="true"
                      className="h-4 w-px bg-[#0D0E11] dark:bg-white/35 shrink-0"
                    />
                  )}
                  <button
                    type="button"
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => onSelectSection(section.id)}
                    className={`relative rounded-lg px-3 py-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF] ${
                      isActive
                        ? 'text-white dark:text-[#0D0E11] font-semibold'
                        : 'text-zinc-600 dark:text-slate-300 hover:text-[#0D0E11] dark:hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="headerSectionHighlight"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[#0D0E11] dark:bg-white shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{section.label}</span>
                  </button>
                </React.Fragment>
              );
            })}
          </nav>

          <span
            aria-hidden="true"
            className="hidden sm:inline-block h-4 w-px bg-[#0D0E11] dark:bg-white/35 shrink-0"
          />

          {/* Animated Light/Dark Theme Toggle */}
          <div className="flex items-center shrink-0">
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-200/90 dark:border-white/14 bg-white dark:bg-[#171C29] px-3.5 py-2 text-xs font-semibold text-[#0D0E11] dark:text-slate-100 hover:border-zinc-300 dark:hover:border-white/25 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0F131D]"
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
              <span>{isDark ? 'Light' : 'Dark'}</span>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Subtle reading progress hairline */}
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
        className="h-[2px] w-full bg-[#2554FF] dark:bg-[#6C8CFF]"
        aria-hidden="true"
      />
    </header>
  );
}
