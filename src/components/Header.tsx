import React from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import { CHAPTERS, type ChapterId } from '../data/lawsData';

export type CategoryFilter = 'all' | ChapterId;
export type ThemeMode = 'light' | 'dark';

interface HeaderProps {
  selectedCategory: CategoryFilter;
  theme: ThemeMode;
  onSelectCategory: (cat: CategoryFilter) => void;
  onToggleTheme: () => void;
}

export function Header({
  selectedCategory,
  theme,
  onSelectCategory,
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
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => {
            onSelectCategory('all');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display text-lg font-bold tracking-[-0.03em] text-[#0D0E11] dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0F131D] rounded"
        >
          UX Principle
        </button>

        {/* Zone 2: 4 concise single-line category filter links */}
        <nav
          aria-label="Categories"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-500 dark:text-slate-400"
        >
          {CHAPTERS.map((chapter) => {
            const isActive = selectedCategory === chapter.id;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onSelectCategory(chapter.id)}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF] rounded ${
                  isActive
                    ? 'text-[#0D0E11] dark:text-white'
                    : 'text-zinc-500 dark:text-slate-400 hover:text-[#0D0E11] dark:hover:text-white'
                }`}
              >
                {chapter.navLabel}
                {isActive && (
                  <motion.span
                    layoutId="headerCategoryUnderline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-x-0 -bottom-[19px] h-[2px] bg-[#0D0E11] dark:bg-white"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action — Animated Light/Dark Theme Toggle */}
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

      {/* Subtle reading progress hairline */}
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
        className="h-[2px] w-full bg-[#2554FF] dark:bg-[#6C8CFF]"
        aria-hidden="true"
      />
    </header>
  );
}
