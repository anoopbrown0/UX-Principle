import React from 'react';
import type { ChapterId } from '../data/lawsData';

interface ChapterEmblemProps {
  chapterId: ChapterId;
  dark?: boolean;
  className?: string;
}

const ACCENT_MAP: Record<ChapterId, string> = {
  decide: '#2554FF',
  perception: '#0E7C61',
  memory: '#D94423',
  strategy: '#C47B0E',
};

export function ChapterEmblem({ chapterId, dark = false, className = 'h-7 w-7' }: ChapterEmblemProps) {
  const strokeMain = dark ? '#F4F4F5' : '#0D0E11';
  const accent = ACCENT_MAP[chapterId];

  switch (chapterId) {
    case 'decide':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="12" stroke={strokeMain} strokeWidth="1.6" strokeOpacity="0.24" />
          <circle cx="16" cy="16" r="7" stroke={strokeMain} strokeWidth="1.6" />
          <circle cx="16" cy="16" r="3" fill={accent} />
        </svg>
      );
    case 'perception':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="4.5" y="4.5" width="9.5" height="9.5" rx="2.5" stroke={strokeMain} strokeWidth="1.6" />
          <rect x="18" y="4.5" width="9.5" height="9.5" rx="2.5" fill={accent} />
          <rect x="4.5" y="18" width="9.5" height="9.5" rx="2.5" stroke={strokeMain} strokeWidth="1.6" strokeOpacity="0.3" />
          <rect x="18" y="18" width="9.5" height="9.5" rx="2.5" stroke={strokeMain} strokeWidth="1.6" />
        </svg>
      );
    case 'memory':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 22C7.5 22 8.5 10 12 10C15.5 10 16.5 22 20 22C23.5 22 24.5 10 28 10"
            stroke={strokeMain}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="12" cy="10" r="2.75" fill={accent} />
          <circle cx="28" cy="10" r="2.75" fill={accent} />
        </svg>
      );
    case 'strategy':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M5 24L13.5 15.5L18.5 20.5L27 9"
            stroke={strokeMain}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="27" cy="9" r="3.2" fill={accent} />
          <line x1="5" y1="26.5" x2="27" y2="26.5" stroke={strokeMain} strokeWidth="1.3" strokeOpacity="0.22" />
        </svg>
      );
  }
}
