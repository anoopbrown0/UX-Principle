import React from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'motion/react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import type { ChapterId, UxLaw } from '../data/lawsData';
import { LawVisual } from './LawVisual';

interface LawCardProps {
  law: UxLaw;
  isLearned: boolean;
  isDark: boolean;
  index: number;
  onOpen: (lawId: string) => void;
}

const CARD_GLOW: Record<ChapterId, { light: string; dark: string; topBorder: string }> = {
  decide: {
    light: 'rgba(37, 84, 255, 0.08)',
    dark: 'rgba(99, 134, 255, 0.16)',
    topBorder: 'from-transparent via-[#2554FF]/60 dark:via-[#6386FF]/70 to-transparent',
  },
  perception: {
    light: 'rgba(14, 124, 97, 0.08)',
    dark: 'rgba(40, 185, 148, 0.16)',
    topBorder: 'from-transparent via-[#0E7C61]/60 dark:via-[#28B994]/70 to-transparent',
  },
  memory: {
    light: 'rgba(217, 68, 35, 0.08)',
    dark: 'rgba(242, 107, 75, 0.16)',
    topBorder: 'from-transparent via-[#D94423]/60 dark:via-[#F26B4B]/70 to-transparent',
  },
  strategy: {
    light: 'rgba(196, 123, 14, 0.09)',
    dark: 'rgba(232, 165, 53, 0.16)',
    topBorder: 'from-transparent via-[#C47B0E]/60 dark:via-[#E8A535]/70 to-transparent',
  },
};

export function LawCard({ law, isLearned, isDark, index, onOpen }: LawCardProps) {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const glow = CARD_GLOW[law.chapterId];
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
      onClick={() => onOpen(law.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(law.id);
        }
      }}
      className="group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/90 dark:border-white/[0.11] bg-gradient-to-b from-white to-[#FAFAFA] dark:from-[#181D2B]/95 dark:to-[#131723]/95 p-5 lg:p-6 xl:p-7 shadow-[0_2px_10px_-6px_rgba(13,14,17,0.08)] dark:shadow-[0_12px_32px_-16px_rgba(0,0,0,0.55)] backdrop-blur-xs transition-colors duration-200 hover:border-zinc-300 dark:hover:border-white/[0.24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF]"
    >
      {/* Pointer-following clean ambient gradient glow */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Delicate top-edge gradient highlight on hover */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-6 top-0 h-[1.5px] bg-gradient-to-r opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${glow.topBorder}`}
      />

      <div className="relative z-10">
        {/* Bold Minimalist Geometric Poster Graphic */}
        <LawVisual lawId={law.id} chapterId={law.chapterId} isDark={isDark} />

        {/* Unboxed Index & Category Metadata */}
        <div className="mt-4 lg:mt-5 flex items-center justify-between gap-2 text-xs lg:text-[13px] text-zinc-500 dark:text-slate-400">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-mono font-medium text-zinc-400 dark:text-slate-500 tabular-nums">
              {law.number}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{law.categoryLabel}</span>
          </div>

          {isLearned && (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#2554FF] dark:text-[#7A9AFF] shrink-0">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Read
            </span>
          )}
        </div>

        {/* Bold Law Title & Concise Info */}
        <h3 className="mt-2 font-display text-xl lg:text-[1.35rem] xl:text-2xl font-bold tracking-[-0.02em] text-[#0D0E11] dark:text-white group-hover:text-[#2554FF] dark:group-hover:text-[#86A4FF] transition-colors">
          {law.name}
        </h3>
        <p className="mt-1.5 lg:mt-2 text-sm lg:text-[15px] leading-relaxed text-zinc-600 dark:text-slate-300 dark:tracking-[0.01em]">
          {law.oneLiner}
        </p>
      </div>

      {/* Quiet Website Example Cue */}
      <div className="relative z-10 mt-5 lg:mt-6 flex items-center justify-between gap-2 border-t border-zinc-100 dark:border-white/10 pt-3.5 lg:pt-4 text-xs lg:text-[13px]">
        <span className="text-zinc-500 dark:text-slate-400 truncate">
          Example:{' '}
          <span className="font-medium text-zinc-800 dark:text-slate-100">
            {law.websiteExample.siteName}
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
