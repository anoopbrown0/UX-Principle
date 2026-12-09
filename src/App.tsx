import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import { CHAPTERS, UX_LAWS } from './data/lawsData';
import { Header, type CategoryFilter, type ThemeMode } from './components/Header';
import { ChapterSection } from './components/ChapterSection';
import { LawDetailModal } from './components/LawDetailModal';
import { DonNormanModal } from './components/DonNormanModal';
import { Footer } from './components/Footer';

const STORAGE_KEY = 'laws_of_ux_learned_v1';
const THEME_KEY = 'laws_of_ux_theme_v1';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [selectedLawId, setSelectedLawId] = useState<string | null>(null);
  const [normanModalOpen, setNormanModalOpen] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'light';
  });

  const [learnedIds, setLearnedIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage access errors
    }
    return [];
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage write errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(learnedIds));
    } catch {
      // Ignore storage write errors
    }
  }, [learnedIds]);

  const visibleChapters = useMemo(() => {
    if (selectedCategory === 'all') return CHAPTERS;
    return CHAPTERS.filter((c) => c.id === selectedCategory);
  }, [selectedCategory]);

  const selectedLaw = useMemo(
    () => UX_LAWS.find((l) => l.id === selectedLawId) ?? null,
    [selectedLawId]
  );

  const handleToggleLearned = (lawId: string) => {
    setLearnedIds((prev) =>
      prev.includes(lawId) ? prev.filter((id) => id !== lawId) : [...prev, lawId]
    );
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const filterOptions: { id: CategoryFilter; label: string; count: number }[] = [
    { id: 'all', label: 'All Principles', count: UX_LAWS.length },
    ...CHAPTERS.map((chapter) => ({
      id: chapter.id as CategoryFilter,
      label: chapter.navLabel,
      count: UX_LAWS.filter((l) => l.chapterId === chapter.id).length,
    })),
  ];

  const isDark = theme === 'dark';

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen canvas-gradient-backdrop text-[#0D0E11] dark:text-[#F4F6FA] transition-colors duration-200">
        <Header
          selectedCategory={selectedCategory}
          theme={theme}
          onSelectCategory={setSelectedCategory}
          onToggleTheme={handleToggleTheme}
        />

        <main className="mx-auto max-w-[1200px] px-4 pt-12 pb-20 sm:px-6 sm:pt-16 lg:px-8">
          {/* Bold, Minimal Intro & Category Filter */}
          <div className="pb-8 sm:pb-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="min-w-0">
                <motion.h1
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-[clamp(2.5rem,5.2vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#0D0E11] dark:text-white"
                >
                  UX Principle
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-slate-300 sm:text-lg"
                >
                  All 30 essential psychology principles behind clear, intuitive interfaces. Filter by category and select any principle to explore its interactive website example.
                </motion.p>
              </div>

              {/* Compact Playful Don Norman Editorial Cameo */}
              <motion.button
                type="button"
                onClick={() => setNormanModalOpen(true)}
                initial={{ opacity: 0, scale: 0.94, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -3, transition: { type: 'spring', stiffness: 360, damping: 24 } }}
                whileTap={{ scale: 0.98 }}
                className="group flex items-center gap-3.5 self-start md:self-center rounded-2xl border border-zinc-200/80 dark:border-white/12 bg-white/80 dark:bg-[#171C29]/85 p-2.5 pr-4 backdrop-blur-sm shadow-[0_6px_20px_-10px_rgba(13,14,17,0.12)] dark:shadow-[0_12px_28px_-14px_rgba(0,0,0,0.55)] text-left transition-colors hover:border-[#2554FF]/40 dark:hover:border-[#6386FF]/45 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF]"
              >
                <div className="relative h-16 w-16 sm:h-[74px] sm:w-[74px] shrink-0 overflow-hidden rounded-xl border border-black/5 dark:border-white/10 bg-gradient-to-br from-[#DCE4FF] to-[#F6F1E7] dark:from-[#1D2847] dark:to-[#181D2B] transition-transform duration-300 ease-out group-hover:-rotate-2 group-hover:scale-[1.04]">
                  {portraitFailed ? (
                    <div className="flex h-full w-full items-center justify-center font-display text-lg font-bold text-[#2554FF] dark:text-[#7A9AFF]">
                      DN
                    </div>
                  ) : (
                    <img
                      src="/src/assets/images/don_norman_playful_1796813809761.jpg"
                      alt="Playful editorial portrait of Don Norman holding a minimalist teapot"
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>

                <div className="min-w-0">
                  <div className="font-display text-sm font-bold text-[#0D0E11] dark:text-white group-hover:text-[#2554FF] dark:group-hover:text-[#86A4FF] transition-colors whitespace-nowrap">
                    Don Norman
                  </div>
                  <div className="mt-0.5 text-xs text-zinc-500 dark:text-slate-400 leading-snug max-w-[165px]">
                    “Good design is actually a lot harder to notice.”
                  </div>
                  <div className="mt-1 font-mono text-[10px] font-medium text-[#2554FF] dark:text-[#86A4FF]">
                    Bio & UI/UX Books →
                  </div>
                </div>
              </motion.button>
            </div>

            {/* Clean Category Filter Bar */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <div
                role="tablist"
                aria-label="Filter laws by category"
                className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#EAEAE6] dark:bg-[#171C29]/90 border border-transparent dark:border-white/12 p-1.5 backdrop-blur-sm transition-colors duration-200"
              >
                {filterOptions.map((option) => {
                  const active = selectedCategory === option.id;
                  return (
                    <button
                      key={option.id}
                      role="tab"
                      aria-selected={active}
                      type="button"
                      onClick={() => setSelectedCategory(option.id)}
                      className={`relative rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF] ${
                        active
                          ? 'text-white dark:text-[#0D0E11]'
                          : 'text-zinc-600 dark:text-zinc-400 hover:text-[#0D0E11] dark:hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="categoryFilterPill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-[#0D0E11] dark:bg-white shadow-xs"
                        />
                      )}
                      <span className="relative z-10 inline-flex items-center gap-1.5">
                        <span>{option.label}</span>
                        <span
                          className={`font-mono text-[11px] tabular-nums ${
                            active
                              ? 'text-zinc-300 dark:text-zinc-500'
                              : 'text-zinc-400 dark:text-zinc-500'
                          }`}
                        >
                          {option.count}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="font-mono text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                {learnedIds.length} of {UX_LAWS.length} explored
              </div>
            </div>
          </div>

          {/* Filtered Category Sections */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              {visibleChapters.map((chapter) => (
                <ChapterSection
                  key={chapter.id}
                  chapter={chapter}
                  laws={UX_LAWS.filter((l) => l.chapterId === chapter.id)}
                  learnedIds={learnedIds}
                  isDark={isDark}
                  onOpenLaw={setSelectedLawId}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer
          learnedCount={learnedIds.length}
          totalCount={UX_LAWS.length}
          onSelectChapter={(id) => {
            setSelectedCategory(id);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onResetProgress={() => setLearnedIds([])}
        />

        <LawDetailModal
          law={selectedLaw}
          isLearned={selectedLaw ? learnedIds.includes(selectedLaw.id) : false}
          onClose={() => setSelectedLawId(null)}
          onToggleLearned={handleToggleLearned}
          onNavigateLaw={setSelectedLawId}
        />

        <DonNormanModal
          open={normanModalOpen}
          onClose={() => setNormanModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
