import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import { Search, X } from 'lucide-react';
import { CHAPTERS, UX_LAWS } from './data/lawsData';
import { FOUNDATIONAL_PILLARS } from './data/foundationalData';
import {
  AI_CATEGORIES,
  AI_TOPICS,
  type AiCategoryId,
} from './data/humanAiData';
import {
  Header,
  type AppSection,
  type CategoryFilter,
  type ThemeMode,
} from './components/Header';
import { ChapterSection } from './components/ChapterSection';
import {
  FoundationalSection,
  HumanAiCategorySection,
} from './components/ReferenceCards';
import { LawDetailModal } from './components/LawDetailModal';
import {
  ReferenceDetailModal,
  type ActiveReferenceItem,
} from './components/ReferenceDetailModal';
import { DonNormanModal } from './components/DonNormanModal';
import { FounderModal } from './components/FounderModal';
import { HeroCameoDeck } from './components/HeroCameoDeck';
import { InterviewSection } from './components/InterviewSection';
import { UXScannerHome } from './components/UXScannerHome';
import { Footer } from './components/Footer';

const STORAGE_KEY = 'laws_of_ux_learned_v1';
const THEME_KEY = 'laws_of_ux_theme_v1';

type LibraryCollection = 'all' | 'foundational' | 'laws' | 'human-ai';
type AiCategoryFilter = 'all' | AiCategoryId;

const TOTAL_LIBRARY_COUNT =
  FOUNDATIONAL_PILLARS.length + UX_LAWS.length + AI_TOPICS.length;

const MOBILE_MEDIA_QUERY = '(max-width: 639px)';

function getDefaultCollection(): LibraryCollection {
  if (typeof window === 'undefined') return 'all';
  return window.matchMedia(MOBILE_MEDIA_QUERY).matches ? 'foundational' : 'all';
}

export default function App() {
  const [activeSection, setActiveSection] = useState<AppSection>('scan');
  const [scanResetSignal, setScanResetSignal] = useState(0);
  const [isScanIdle, setIsScanIdle] = useState(true);
  const [activeCollection, setActiveCollection] =
    useState<LibraryCollection>(getDefaultCollection);
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('all');
  const [selectedAiCategory, setSelectedAiCategory] =
    useState<AiCategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLawId, setSelectedLawId] = useState<string | null>(null);
  const [activeReference, setActiveReference] =
    useState<ActiveReferenceItem>(null);
  const [normanModalOpen, setNormanModalOpen] = useState(false);
  const [founderModalOpen, setFounderModalOpen] = useState(false);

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

  useEffect(() => {
    const mql = window.matchMedia(MOBILE_MEDIA_QUERY);
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setActiveCollection((prev) => (prev === 'all' ? 'foundational' : prev));
      }
    };
    if (mql.matches) {
      setActiveCollection((prev) => (prev === 'all' ? 'foundational' : prev));
    }
    mql.addEventListener('change', handleViewportChange);
    return () => mql.removeEventListener('change', handleViewportChange);
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredPillars = useMemo(() => {
    if (!normalizedQuery) return FOUNDATIONAL_PILLARS;
    return FOUNDATIONAL_PILLARS.filter(
      (pillar) =>
        pillar.name.toLowerCase().includes(normalizedQuery) ||
        pillar.oneLiner.toLowerCase().includes(normalizedQuery) ||
        pillar.plainEnglish.toLowerCase().includes(normalizedQuery) ||
        pillar.benchmarkProduct.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredLaws = useMemo(() => {
    const byCategory =
      selectedCategory === 'all'
        ? UX_LAWS
        : UX_LAWS.filter((law) => law.chapterId === selectedCategory);
    if (!normalizedQuery) return byCategory;
    return byCategory.filter(
      (law) =>
        law.name.toLowerCase().includes(normalizedQuery) ||
        law.categoryLabel.toLowerCase().includes(normalizedQuery) ||
        law.oneLiner.toLowerCase().includes(normalizedQuery) ||
        law.plainEnglish.toLowerCase().includes(normalizedQuery) ||
        law.websiteExample.siteName.toLowerCase().includes(normalizedQuery)
    );
  }, [selectedCategory, normalizedQuery]);

  const visibleChapters = useMemo(() => {
    const base =
      selectedCategory === 'all'
        ? CHAPTERS
        : CHAPTERS.filter((c) => c.id === selectedCategory);
    return base.filter((chapter) =>
      filteredLaws.some((law) => law.chapterId === chapter.id)
    );
  }, [selectedCategory, filteredLaws]);

  const filteredAiTopics = useMemo(() => {
    const byCategory =
      selectedAiCategory === 'all'
        ? AI_TOPICS
        : AI_TOPICS.filter((topic) => topic.categoryId === selectedAiCategory);
    if (!normalizedQuery) return byCategory;
    return byCategory.filter((topic) => {
      const cat = AI_CATEGORIES.find((c) => c.id === topic.categoryId);
      return (
        topic.name.toLowerCase().includes(normalizedQuery) ||
        topic.oneLiner.toLowerCase().includes(normalizedQuery) ||
        topic.plainEnglish.toLowerCase().includes(normalizedQuery) ||
        (cat?.name.toLowerCase().includes(normalizedQuery) ?? false)
      );
    });
  }, [selectedAiCategory, normalizedQuery]);

  const visibleAiCategories = useMemo(() => {
    const base =
      selectedAiCategory === 'all'
        ? AI_CATEGORIES
        : AI_CATEGORIES.filter((c) => c.id === selectedAiCategory);
    return base.filter((category) =>
      filteredAiTopics.some((topic) => topic.categoryId === category.id)
    );
  }, [selectedAiCategory, filteredAiTopics]);

  const selectedLaw = useMemo(
    () => UX_LAWS.find((l) => l.id === selectedLawId) ?? null,
    [selectedLawId]
  );

  const handleToggleLearned = (itemId: string) => {
    setLearnedIds((prev) =>
      prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleSelectSection = (section: AppSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetHome = () => {
    setActiveSection('scan');
    setScanResetSignal((prev) => prev + 1);
    setActiveCollection(getDefaultCollection());
    setSelectedCategory('all');
    setSelectedAiCategory('all');
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExplorePrinciples = (initialQuery?: string) => {
    setActiveSection('principles');
    if (initialQuery && initialQuery.trim()) {
      setActiveCollection('all');
      setSelectedCategory('all');
      setSelectedAiCategory('all');
      setSearchQuery(initialQuery.trim());
    } else {
      setSearchQuery('');
      setActiveCollection(getDefaultCollection());
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPillar = (pillarId: string) => {
    const found = FOUNDATIONAL_PILLARS.find((p) => p.id === pillarId);
    if (found) setActiveReference({ kind: 'pillar', item: found });
  };

  const handleOpenAiTopic = (topicId: string) => {
    const found = AI_TOPICS.find((t) => t.id === topicId);
    if (found) setActiveReference({ kind: 'ai', item: found });
  };

  const collectionOptions: {
    id: LibraryCollection;
    label: string;
    count: number;
  }[] = [
    { id: 'all', label: 'All', count: TOTAL_LIBRARY_COUNT },
    {
      id: 'foundational',
      label: 'Foundational Pillars',
      count: FOUNDATIONAL_PILLARS.length,
    },
    { id: 'laws', label: 'UX Laws', count: UX_LAWS.length },
    { id: 'human-ai', label: 'Human–AI Guide', count: AI_TOPICS.length },
  ];

  const lawFilterOptions: {
    id: CategoryFilter;
    label: string;
    count: number;
  }[] = [
    { id: 'all', label: 'All UX Laws', count: UX_LAWS.length },
    ...CHAPTERS.map((chapter) => ({
      id: chapter.id as CategoryFilter,
      label: chapter.navLabel,
      count: UX_LAWS.filter((l) => l.chapterId === chapter.id).length,
    })),
  ];

  const aiFilterOptions: {
    id: AiCategoryFilter;
    label: string;
    count: number;
  }[] = [
    { id: 'all', label: 'All AI Topics', count: AI_TOPICS.length },
    ...AI_CATEGORIES.map((category) => ({
      id: category.id as AiCategoryFilter,
      label: category.shortLabel,
      count: AI_TOPICS.filter((t) => t.categoryId === category.id).length,
    })),
  ];

  const showFoundational =
    activeCollection === 'all' || activeCollection === 'foundational';
  const showLaws = activeCollection === 'all' || activeCollection === 'laws';
  const showHumanAi =
    activeCollection === 'all' || activeCollection === 'human-ai';

  const totalVisibleMatches =
    (showFoundational ? filteredPillars.length : 0) +
    (showLaws ? filteredLaws.length : 0) +
    (showHumanAi ? filteredAiTopics.length : 0);

  const isDark = theme === 'dark';

  const activeReferenceLearned = activeReference
    ? learnedIds.includes(
        activeReference.kind === 'pillar'
          ? `pillar:${activeReference.item.id}`
          : `ai:${activeReference.item.id}`
      )
    : false;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen canvas-gradient-backdrop text-[#0D0E11] dark:text-[#F4F6FA] transition-colors duration-200">
        <Header
          activeSection={activeSection}
          theme={theme}
          onSelectSection={handleSelectSection}
          onResetHome={handleResetHome}
          onToggleTheme={handleToggleTheme}
        />

        <main
          className={`mx-auto max-w-[1200px] lg:max-w-[1440px] xl:max-w-[1580px] px-4 sm:px-6 lg:px-10 xl:px-12 ${
            activeSection === 'scan' && isScanIdle
              ? 'pt-4 pb-6'
              : 'pt-10 pb-20 sm:pt-14'
          }`}
        >
          <AnimatePresence mode="wait">
            {activeSection === 'scan' ? (
              <motion.div
                key="section-scan"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              >
                <UXScannerHome
                  onOpenLaw={setSelectedLawId}
                  onOpenPillar={handleOpenPillar}
                  onOpenAiTopic={handleOpenAiTopic}
                  onExplorePrinciples={handleExplorePrinciples}
                  onPhaseChange={(nextPhase) =>
                    setIsScanIdle(nextPhase === 'idle')
                  }
                  resetSignal={scanResetSignal}
                />
              </motion.div>
            ) : activeSection === 'principles' ? (
              <motion.div
                key="section-principles"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Bold, Minimal Intro & Collection Bar */}
                <div className="pb-6 sm:pb-8">
                  <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                    <div className="min-w-0">
                      <motion.h1
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.35,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="font-display text-[clamp(2.5rem,5.2vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#0D0E11] dark:text-white"
                      >
                        UX Principle
                      </motion.h1>

                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.35,
                          delay: 0.05,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-slate-300 sm:text-lg"
                      >
                        The complete interactive UX reference: 7 foundational pillars, 30 psychology-backed UX laws with live website examples, and 39 Human–AI interaction principles.
                      </motion.p>
                    </div>

                    {/* Swappable Editorial Cameo Deck: Don Norman & Founder Anoop Brown */}
                    <HeroCameoDeck
                      onOpenNorman={() => setNormanModalOpen(true)}
                      onOpenFounder={() => setFounderModalOpen(true)}
                    />
                  </div>

                  {/* Primary Library Switcher + Instant Search + Explored Counter */}
                  <div className="mt-8 flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
                    <div
                      role="tablist"
                      aria-label="Filter reference collections"
                      className="relative flex max-w-full flex-nowrap items-center gap-1.5 overflow-x-auto no-scrollbar overscroll-x-contain touch-pan-x sm:flex-wrap sm:overflow-visible sm:overscroll-auto rounded-xl bg-[#EAEAE6] dark:bg-[#171C29]/90 border border-transparent dark:border-white/12 p-1.5 backdrop-blur-sm transition-colors duration-200"
                    >
                      {collectionOptions.map((option) => {
                        const active = activeCollection === option.id;
                        return (
                          <button
                            key={option.id}
                            role="tab"
                            aria-selected={active}
                            type="button"
                            onClick={(e) => {
                              setActiveCollection(option.id);
                              if (window.innerWidth < 640) {
                                e.currentTarget.scrollIntoView({
                                  behavior: 'smooth',
                                  inline: 'center',
                                  block: 'nearest',
                                });
                              }
                            }}
                            className={`relative rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF] ${
                              option.id === 'all' ? 'hidden sm:inline-flex' : ''
                            } ${
                              active
                                ? 'text-white dark:text-[#0D0E11]'
                                : 'text-zinc-600 dark:text-zinc-400 hover:text-[#0D0E11] dark:hover:text-white'
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="libraryCollectionPill"
                                transition={{
                                  type: 'spring',
                                  stiffness: 420,
                                  damping: 32,
                                }}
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
                      <span aria-hidden="true" className="w-px shrink-0 sm:hidden" />
                    </div>

                    <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                      {/* Quick Search Input */}
                      <div className="relative flex-1 sm:flex-none sm:w-64 lg:w-72">
                        <Search
                          className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400 dark:text-slate-500"
                          aria-hidden="true"
                        />
                        <input
                          type="search"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search principles, laws, AI..."
                          aria-label="Search UX principles, laws, and Human-AI topics"
                          className="w-full rounded-xl border border-zinc-200/90 dark:border-white/12 bg-white/85 dark:bg-[#171C29]/90 py-2 pr-8 pl-9 text-xs sm:text-sm text-[#0D0E11] dark:text-white placeholder:text-zinc-400 dark:placeholder:text-slate-500 backdrop-blur-sm transition-colors focus:border-[#2554FF] dark:focus:border-[#7A9AFF] focus:outline-none focus:ring-2 focus:ring-[#2554FF]/20"
                        />
                        {searchQuery && (
                          <button
                            type="button"
                            onClick={() => setSearchQuery('')}
                            aria-label="Clear search"
                            className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-0.5 text-zinc-400 hover:text-[#0D0E11] dark:hover:text-white"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>

                      <div className="font-mono text-xs text-zinc-500 dark:text-zinc-400 tabular-nums whitespace-nowrap">
                        {learnedIds.length} of {TOTAL_LIBRARY_COUNT} explored
                      </div>
                    </div>
                  </div>
                </div>

                {/* Empty Search State */}
                {totalVisibleMatches === 0 ? (
                  <div className="my-12 rounded-2xl border border-zinc-200/80 dark:border-white/10 bg-white/75 dark:bg-[#171C29]/75 p-10 text-center backdrop-blur-sm">
                    <p className="font-display text-lg font-bold text-[#0D0E11] dark:text-white">
                      No matching principles found
                    </p>
                    <p className="mt-1.5 text-sm text-zinc-500 dark:text-slate-400">
                      Try clearing your search or switching back to all collections.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setActiveCollection(getDefaultCollection());
                        setSelectedCategory('all');
                        setSelectedAiCategory('all');
                      }}
                      className="mt-4 inline-flex items-center rounded-lg bg-[#0D0E11] dark:bg-white px-4 py-2 text-xs font-semibold text-white dark:text-[#0D0E11] hover:opacity-90 transition-opacity"
                    >
                      Reset filters
                    </button>
                  </div>
                ) : (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${activeCollection}-${selectedCategory}-${selectedAiCategory}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      {/* PART 1: THE 7 FOUNDATIONAL UX PILLARS */}
                      {showFoundational && filteredPillars.length > 0 && (
                        <FoundationalSection
                          pillars={filteredPillars}
                          learnedIds={learnedIds}
                          isDark={isDark}
                          onOpenPillar={handleOpenPillar}
                        />
                      )}

                      {/* PART 2: 30 PSYCHOLOGY-BACKED UX LAWS */}
                      {showLaws && (
                        <div className="pt-4">
                          {/* Sub-header & Category Filter for UX Laws */}
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-zinc-200/70 dark:border-white/10 pt-8">
                            <div>
                              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2554FF] dark:text-[#7A9AFF]">
                                Psychology-Backed Collection · 30 Laws
                              </div>
                              <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#0D0E11] dark:text-white">
                                UX Laws with Live Website Examples
                              </h2>
                            </div>

                            <div
                              role="tablist"
                              aria-label="Filter UX laws by category"
                              className="flex flex-wrap items-center gap-1 rounded-xl bg-[#EAEAE6]/80 dark:bg-[#171C29]/85 border border-transparent dark:border-white/10 p-1"
                            >
                              {lawFilterOptions.map((option) => {
                                const active = selectedCategory === option.id;
                                return (
                                  <button
                                    key={option.id}
                                    role="tab"
                                    aria-selected={active}
                                    type="button"
                                    onClick={() =>
                                      setSelectedCategory(option.id)
                                    }
                                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                                      active
                                        ? 'bg-[#0D0E11] text-white dark:bg-white dark:text-[#0D0E11] shadow-xs'
                                        : 'text-zinc-600 dark:text-zinc-400 hover:text-[#0D0E11] dark:hover:text-white'
                                    }`}
                                  >
                                    <span>{option.label}</span>
                                    <span
                                      className={`ml-1.5 font-mono text-[10px] tabular-nums ${
                                        active
                                          ? 'text-zinc-300 dark:text-zinc-500'
                                          : 'text-zinc-400 dark:text-zinc-500'
                                      }`}
                                    >
                                      {option.count}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {visibleChapters.map((chapter) => (
                            <ChapterSection
                              key={chapter.id}
                              chapter={chapter}
                              laws={filteredLaws.filter(
                                (l) => l.chapterId === chapter.id
                              )}
                              learnedIds={learnedIds}
                              isDark={isDark}
                              onOpenLaw={setSelectedLawId}
                            />
                          ))}
                        </div>
                      )}

                      {/* PART 3: HUMAN–AI INTERACTION GUIDE (9 CATEGORIES · 39 TOPICS) */}
                      {showHumanAi && (
                        <div className="pt-4">
                          <div className="flex flex-col gap-4 border-t border-zinc-200/70 dark:border-white/10 pt-8">
                            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                              <div>
                                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0E7C61] dark:text-[#34D399]">
                                  Probabilistic Systems · 9 Categories · 39 Topics
                                </div>
                                <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#0D0E11] dark:text-white">
                                  Human–AI Interaction Guide
                                </h2>
                              </div>
                              <p className="max-w-md text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 sm:text-right">
                                Applied design patterns for uncertainty, calibrated trust, transparency, human agency, and long-term AI reliance.
                              </p>
                            </div>

                            <div
                              role="tablist"
                              aria-label="Filter Human-AI interaction categories"
                              className="flex flex-wrap items-center gap-1 rounded-xl bg-[#EAEAE6]/80 dark:bg-[#171C29]/85 border border-transparent dark:border-white/10 p-1"
                            >
                              {aiFilterOptions.map((option) => {
                                const active =
                                  selectedAiCategory === option.id;
                                return (
                                  <button
                                    key={option.id}
                                    role="tab"
                                    aria-selected={active}
                                    type="button"
                                    onClick={() =>
                                      setSelectedAiCategory(option.id)
                                    }
                                    className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                                      active
                                        ? 'bg-[#0D0E11] text-white dark:bg-white dark:text-[#0D0E11] shadow-xs'
                                        : 'text-zinc-600 dark:text-zinc-400 hover:text-[#0D0E11] dark:hover:text-white'
                                    }`}
                                  >
                                    <span>{option.label}</span>
                                    <span
                                      className={`ml-1.5 font-mono text-[10px] tabular-nums ${
                                        active
                                          ? 'text-zinc-300 dark:text-zinc-500'
                                          : 'text-zinc-400 dark:text-zinc-500'
                                      }`}
                                    >
                                      {option.count}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {visibleAiCategories.map((category) => (
                            <HumanAiCategorySection
                              key={category.id}
                              category={category}
                              topics={filteredAiTopics.filter(
                                (t) => t.categoryId === category.id
                              )}
                              learnedIds={learnedIds}
                              isDark={isDark}
                              onOpenTopic={handleOpenAiTopic}
                            />
                          ))}
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="section-interviews"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <InterviewSection onOpenLaw={setSelectedLawId} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {!(activeSection === 'scan' && isScanIdle) && (
          <Footer
            learnedCount={learnedIds.length}
            totalCount={TOTAL_LIBRARY_COUNT}
            onSelectSection={handleSelectSection}
            onResetProgress={() => setLearnedIds([])}
          />
        )}

        <LawDetailModal
          law={selectedLaw}
          isLearned={selectedLaw ? learnedIds.includes(selectedLaw.id) : false}
          onClose={() => setSelectedLawId(null)}
          onToggleLearned={handleToggleLearned}
          onNavigateLaw={setSelectedLawId}
        />

        <ReferenceDetailModal
          activeItem={activeReference}
          isDark={isDark}
          isLearned={activeReferenceLearned}
          onClose={() => setActiveReference(null)}
          onToggleLearned={handleToggleLearned}
          onNavigatePillar={handleOpenPillar}
          onNavigateAiTopic={handleOpenAiTopic}
          onOpenLaw={(lawId) => setSelectedLawId(lawId)}
        />

        <DonNormanModal
          open={normanModalOpen}
          onClose={() => setNormanModalOpen(false)}
        />

        <FounderModal
          open={founderModalOpen}
          onClose={() => setFounderModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
