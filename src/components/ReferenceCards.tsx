import React from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'motion/react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import type { FoundationalPillar } from '../data/foundationalData';
import type { AiCategory, AiTopic } from '../data/humanAiData';
import {
  AiCategoryEmblem,
  AiTopicVisual,
  PILLAR_TONES,
  PillarVisual,
} from './ReferenceVisuals';

const TONE_GLOW: Record<
  'indigo' | 'teal' | 'coral' | 'amber',
  { light: string; dark: string; topBorder: string }
> = {
  indigo: {
    light: 'rgba(37, 84, 255, 0.08)',
    dark: 'rgba(99, 134, 255, 0.16)',
    topBorder:
      'from-transparent via-[#2554FF]/60 dark:via-[#6386FF]/70 to-transparent',
  },
  teal: {
    light: 'rgba(14, 124, 97, 0.08)',
    dark: 'rgba(40, 185, 148, 0.16)',
    topBorder:
      'from-transparent via-[#0E7C61]/60 dark:via-[#28B994]/70 to-transparent',
  },
  coral: {
    light: 'rgba(217, 68, 35, 0.08)',
    dark: 'rgba(242, 107, 75, 0.16)',
    topBorder:
      'from-transparent via-[#D94423]/60 dark:via-[#F26B4B]/70 to-transparent',
  },
  amber: {
    light: 'rgba(196, 123, 14, 0.09)',
    dark: 'rgba(232, 165, 53, 0.16)',
    topBorder:
      'from-transparent via-[#C47B0E]/60 dark:via-[#E8A535]/70 to-transparent',
  },
};

interface PillarCardProps {
  pillar: FoundationalPillar;
  isLearned: boolean;
  isDark: boolean;
  index: number;
  onOpen: (pillarId: string) => void;
}

export function PillarCard({
  pillar,
  isLearned,
  isDark,
  index,
  onOpen,
}: PillarCardProps) {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const tone = PILLAR_TONES[pillar.id] ?? 'indigo';
  const glow = TONE_GLOW[tone];
  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, ${
    isDark ? glow.dark : glow.light
  }, transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{
        duration: 0.34,
        delay: Math.min(index * 0.035, 0.2),
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{
        y: -5,
        transition: { type: 'spring', stiffness: 360, damping: 26 },
      }}
      whileTap={{ scale: 0.99 }}
      onMouseMove={handleMouseMove}
      onClick={() => onOpen(pillar.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(pillar.id);
        }
      }}
      className="group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/90 dark:border-white/[0.11] bg-gradient-to-b from-white to-[#FAFAFA] dark:from-[#181D2B]/95 dark:to-[#131723]/95 p-5 lg:p-6 xl:p-7 shadow-[0_2px_10px_-6px_rgba(13,14,17,0.08)] dark:shadow-[0_12px_32px_-16px_rgba(0,0,0,0.55)] backdrop-blur-xs transition-colors duration-200 hover:border-zinc-300 dark:hover:border-white/[0.24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF]"
    >
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-6 top-0 h-[1.5px] bg-gradient-to-r opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${glow.topBorder}`}
      />

      <div className="relative z-10">
        <PillarVisual pillarId={pillar.id} isDark={isDark} />

        <div className="mt-4 lg:mt-5 flex items-center justify-between gap-2 text-xs lg:text-[13px] text-zinc-500 dark:text-slate-400">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-mono font-medium text-zinc-400 dark:text-slate-500 tabular-nums">
              {pillar.number}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">Foundational Pillar</span>
          </div>

          {isLearned && (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#2554FF] dark:text-[#7A9AFF] shrink-0">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Read
            </span>
          )}
        </div>

        <h3 className="mt-2 font-display text-xl lg:text-[1.35rem] xl:text-2xl font-bold tracking-[-0.02em] text-[#0D0E11] dark:text-white group-hover:text-[#2554FF] dark:group-hover:text-[#86A4FF] transition-colors">
          {pillar.name}
        </h3>
        <p className="mt-1.5 lg:mt-2 text-sm lg:text-[15px] leading-relaxed text-zinc-600 dark:text-slate-300 dark:tracking-[0.01em]">
          {pillar.oneLiner}
        </p>
      </div>

      <div className="relative z-10 mt-5 lg:mt-6 flex items-center justify-between gap-2 border-t border-zinc-100 dark:border-white/10 pt-3.5 lg:pt-4 text-xs lg:text-[13px]">
        <span className="text-zinc-500 dark:text-slate-400 truncate">
          Benchmark:{' '}
          <span className="font-medium text-zinc-800 dark:text-slate-100">
            {pillar.benchmarkProduct}
          </span>
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-[#0D0E11] dark:text-slate-100 group-hover:text-[#2554FF] dark:group-hover:text-[#86A4FF] transition-colors whitespace-nowrap shrink-0">
          Explore
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </motion.article>
  );
}

interface AiTopicCardProps {
  topic: AiTopic;
  category: AiCategory;
  isLearned: boolean;
  isDark: boolean;
  index: number;
  onOpen: (topicId: string) => void;
}

export function AiTopicCard({
  topic,
  category,
  isLearned,
  isDark,
  index,
  onOpen,
}: AiTopicCardProps) {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const glow = TONE_GLOW[category.tone];
  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, ${
    isDark ? glow.dark : glow.light
  }, transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{
        duration: 0.34,
        delay: Math.min(index * 0.03, 0.18),
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{
        y: -5,
        transition: { type: 'spring', stiffness: 360, damping: 26 },
      }}
      whileTap={{ scale: 0.99 }}
      onMouseMove={handleMouseMove}
      onClick={() => onOpen(topic.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(topic.id);
        }
      }}
      className="group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/90 dark:border-white/[0.11] bg-gradient-to-b from-white to-[#FAFAFA] dark:from-[#181D2B]/95 dark:to-[#131723]/95 p-5 lg:p-6 xl:p-7 shadow-[0_2px_10px_-6px_rgba(13,14,17,0.08)] dark:shadow-[0_12px_32px_-16px_rgba(0,0,0,0.55)] backdrop-blur-xs transition-colors duration-200 hover:border-zinc-300 dark:hover:border-white/[0.24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF]"
    >
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-6 top-0 h-[1.5px] bg-gradient-to-r opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${glow.topBorder}`}
      />

      <div className="relative z-10">
        <AiTopicVisual
          category={category}
          variantIndex={Number(topic.number) - 1}
          isDark={isDark}
        />

        <div className="mt-4 lg:mt-5 flex items-center justify-between gap-2 text-xs lg:text-[13px] text-zinc-500 dark:text-slate-400">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-mono font-medium text-zinc-400 dark:text-slate-500 tabular-nums">
              AI-{topic.number}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{category.name}</span>
          </div>

          {isLearned && (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#2554FF] dark:text-[#7A9AFF] shrink-0">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Read
            </span>
          )}
        </div>

        <h3 className="mt-2 font-display text-xl lg:text-[1.35rem] xl:text-2xl font-bold tracking-[-0.02em] text-[#0D0E11] dark:text-white group-hover:text-[#2554FF] dark:group-hover:text-[#86A4FF] transition-colors">
          {topic.name}
        </h3>
        <p className="mt-1.5 lg:mt-2 text-sm lg:text-[15px] leading-relaxed text-zinc-600 dark:text-slate-300 dark:tracking-[0.01em]">
          {topic.oneLiner}
        </p>
      </div>

      <div className="relative z-10 mt-5 lg:mt-6 flex items-center justify-between gap-2 border-t border-zinc-100 dark:border-white/10 pt-3.5 lg:pt-4 text-xs lg:text-[13px]">
        <span className="text-zinc-500 dark:text-slate-400 truncate">
          Human–AI Guidance
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-[#0D0E11] dark:text-slate-100 group-hover:text-[#2554FF] dark:group-hover:text-[#86A4FF] transition-colors whitespace-nowrap shrink-0">
          Explore
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </motion.article>
  );
}

interface FoundationalSectionProps {
  pillars: FoundationalPillar[];
  learnedIds: string[];
  isDark: boolean;
  onOpenPillar: (pillarId: string) => void;
}

export function FoundationalSection({
  pillars,
  learnedIds,
  isDark,
  onOpenPillar,
}: FoundationalSectionProps) {
  if (pillars.length === 0) return null;

  return (
    <motion.section
      id="foundational-pillars"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="py-10 sm:py-14"
    >
      <div className="mb-7 flex flex-col gap-2 border-b border-zinc-200/80 dark:border-white/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-start gap-3.5">
          <svg
            viewBox="0 0 28 28"
            fill="none"
            className="mt-0.5 h-7 w-7 shrink-0"
            aria-hidden="true"
          >
            <rect
              x="4"
              y="6"
              width="5"
              height="16"
              rx="1.5"
              fill={isDark ? '#6386FF' : '#2554FF'}
            />
            <rect
              x="11.5"
              y="6"
              width="5"
              height="16"
              rx="1.5"
              fill={isDark ? '#28B994' : '#0E7C61'}
            />
            <rect
              x="19"
              y="6"
              width="5"
              height="16"
              rx="1.5"
              fill={isDark ? '#E8A535' : '#C47B0E'}
            />
          </svg>
          <div>
            <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
              <span className="font-mono font-semibold text-[#0D0E11] dark:text-zinc-100 tabular-nums">
                PILLARS
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {pillars.length} Foundational Principles
              </span>
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-[-0.025em] text-[#0D0E11] dark:text-white sm:text-3xl">
              The Seven Pillars of UX
            </h2>
          </div>
        </div>

        <p className="max-w-md text-sm text-zinc-500 dark:text-zinc-400 sm:text-right">
          The timeless structural bedrock behind clear, humane, and scalable digital products.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7 xl:gap-8">
        {pillars.map((pillar, index) => (
          <PillarCard
            key={pillar.id}
            pillar={pillar}
            isLearned={learnedIds.includes(`pillar:${pillar.id}`)}
            isDark={isDark}
            index={index}
            onOpen={onOpenPillar}
          />
        ))}
      </div>
    </motion.section>
  );
}

interface HumanAiCategorySectionProps {
  category: AiCategory;
  topics: AiTopic[];
  learnedIds: string[];
  isDark: boolean;
  onOpenTopic: (topicId: string) => void;
}

export function HumanAiCategorySection({
  category,
  topics,
  learnedIds,
  isDark,
  onOpenTopic,
}: HumanAiCategorySectionProps) {
  if (topics.length === 0) return null;

  return (
    <motion.section
      key={category.id}
      id={`ai-${category.id}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="py-10 sm:py-14"
    >
      <div className="mb-7 flex flex-col gap-2 border-b border-zinc-200/80 dark:border-white/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-start gap-3.5">
          <AiCategoryEmblem
            categoryId={category.id}
            dark={isDark}
            className="mt-0.5 h-7 w-7 shrink-0"
          />
          <div>
            <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
              <span className="font-mono font-semibold text-[#0D0E11] dark:text-zinc-100 tabular-nums">
                AI {category.number}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{topics.length} Applied Topics</span>
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-[-0.025em] text-[#0D0E11] dark:text-white sm:text-3xl">
              {category.name}
            </h2>
          </div>
        </div>

        <p className="max-w-lg text-sm text-zinc-500 dark:text-zinc-400 sm:text-right">
          {category.thesis}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7 xl:gap-8">
        {topics.map((topic, index) => (
          <AiTopicCard
            key={topic.id}
            topic={topic}
            category={category}
            isLearned={learnedIds.includes(`ai:${topic.id}`)}
            isDark={isDark}
            index={index}
            onOpen={onOpenTopic}
          />
        ))}
      </div>
    </motion.section>
  );
}
