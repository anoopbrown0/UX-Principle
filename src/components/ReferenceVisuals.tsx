import React from 'react';
import type { AiCategory, AiCategoryId } from '../data/humanAiData';

interface VisualPalette {
  accent: string;
  soft: string;
  ink: string;
  surface: string;
  gradientClass: string;
}

const LIGHT_TONES: Record<'indigo' | 'teal' | 'coral' | 'amber', VisualPalette> = {
  indigo: {
    accent: '#2554FF',
    soft: '#D9E3FF',
    ink: '#0D0E11',
    surface: '#FFFFFF',
    gradientClass: 'bg-gradient-to-br from-[#EEF2FF] via-[#F4F6FD] to-[#E2EAFF]',
  },
  teal: {
    accent: '#0E7C61',
    soft: '#CDEEE3',
    ink: '#0D0E11',
    surface: '#FFFFFF',
    gradientClass: 'bg-gradient-to-br from-[#ECF8F4] via-[#F3FAF7] to-[#D9F2E9]',
  },
  coral: {
    accent: '#D94423',
    soft: '#FCDCD4',
    ink: '#0D0E11',
    surface: '#FFFFFF',
    gradientClass: 'bg-gradient-to-br from-[#FDF1EE] via-[#FBF5F3] to-[#FADFD8]',
  },
  amber: {
    accent: '#C47B0E',
    soft: '#FAE6C3',
    ink: '#0D0E11',
    surface: '#FFFFFF',
    gradientClass: 'bg-gradient-to-br from-[#FBF6EB] via-[#FAF7F0] to-[#F6E8CC]',
  },
};

const DARK_TONES: Record<'indigo' | 'teal' | 'coral' | 'amber', VisualPalette> = {
  indigo: {
    accent: '#6386FF',
    soft: '#1F2C52',
    ink: '#F4F4F6',
    surface: '#191D29',
    gradientClass: 'bg-gradient-to-br from-[#141A2E] via-[#131622] to-[#1C2544]',
  },
  teal: {
    accent: '#28B994',
    soft: '#13372E',
    ink: '#F4F4F6',
    surface: '#16211F',
    gradientClass: 'bg-gradient-to-br from-[#10221E] via-[#121A19] to-[#16312B]',
  },
  coral: {
    accent: '#F26B4B',
    soft: '#3D1E19',
    ink: '#F4F4F6',
    surface: '#211817',
    gradientClass: 'bg-gradient-to-br from-[#261614] via-[#1B1415] to-[#361D18]',
  },
  amber: {
    accent: '#E8A535',
    soft: '#3A2B14',
    ink: '#F4F4F6',
    surface: '#211D16',
    gradientClass: 'bg-gradient-to-br from-[#241D13] via-[#1A1713] to-[#332715]',
  },
};

export const PILLAR_TONES: Record<string, 'indigo' | 'teal' | 'coral' | 'amber'> = {
  'user-centered-design': 'indigo',
  usability: 'teal',
  consistency: 'indigo',
  accessibility: 'teal',
  'visual-hierarchy': 'amber',
  'user-control': 'coral',
  'context-awareness': 'amber',
};

export function PillarVisual({
  pillarId,
  isDark = false,
}: {
  pillarId: string;
  isDark?: boolean;
}) {
  const tone = PILLAR_TONES[pillarId] ?? 'indigo';
  const palette = isDark ? DARK_TONES[tone] : LIGHT_TONES[tone];
  const { accent, soft, ink, surface } = palette;

  const renderArtwork = () => {
    switch (pillarId) {
      case 'user-centered-design':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            <circle cx="120" cy="60" r="44" stroke={accent} strokeOpacity="0.24" strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx="120" cy="60" r="28" fill={soft} />
            <circle cx="120" cy="52" r="9" fill={accent} />
            <path d="M104 75 C106 65 134 65 136 75" stroke={accent} strokeWidth="4" strokeLinecap="round" />
            <circle cx="76" cy="60" r="5" fill={ink} fillOpacity="0.22" />
            <circle cx="164" cy="60" r="5" fill={ink} fillOpacity="0.22" />
            <circle cx="120" cy="16" r="5" fill={accent} fillOpacity="0.55" />
          </svg>
        );
      case 'usability':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            <path d="M40 76 H176" stroke={soft} strokeWidth="10" strokeLinecap="round" />
            <path d="M40 76 H138" stroke={accent} strokeWidth="10" strokeLinecap="round" />
            <circle cx="138" cy="76" r="14" fill={surface} stroke={accent} strokeWidth="3.5" />
            <path d="M132 76 L136 80 L145 71" stroke={accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="44" y="34" width="68" height="10" rx="5" fill={ink} fillOpacity="0.16" />
            <rect x="122" y="34" width="40" height="10" rx="5" fill={accent} fillOpacity="0.35" />
          </svg>
        );
      case 'consistency':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            {[46, 100, 154].map((x, idx) => (
              <g key={x}>
                <rect
                  x={x}
                  y="28"
                  width="42"
                  height="64"
                  rx="9"
                  fill={idx === 1 ? accent : surface}
                  fillOpacity={idx === 1 ? 0.14 : 0.95}
                  stroke={idx === 1 ? accent : ink}
                  strokeOpacity={idx === 1 ? 0.85 : 0.16}
                  strokeWidth="1.6"
                />
                <rect x={x + 8} y="38" width="26" height="6" rx="3" fill={accent} fillOpacity={idx === 1 ? 0.9 : 0.45} />
                <rect x={x + 8} y="50" width="20" height="5" rx="2.5" fill={ink} fillOpacity="0.2" />
                <rect x={x + 8} y="74" width="26" height="9" rx="4.5" fill={accent} />
              </g>
            ))}
          </svg>
        );
      case 'accessibility':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            <circle cx="120" cy="60" r="38" fill={soft} />
            <circle cx="120" cy="60" r="24" stroke={accent} strokeWidth="2" />
            <circle cx="120" cy="48" r="5.5" fill={accent} />
            <path d="M104 59 H136" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M120 59 V71 M120 71 L112 83 M120 71 L128 83" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
            <rect x="44" y="52" width="24" height="16" rx="4" stroke={ink} strokeOpacity="0.28" strokeWidth="1.5" />
            <rect x="172" y="52" width="24" height="16" rx="4" fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="1.5" />
          </svg>
        );
      case 'visual-hierarchy':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            <rect x="42" y="24" width="156" height="22" rx="6" fill={accent} />
            <rect x="42" y="54" width="108" height="14" rx="5" fill={accent} fillOpacity="0.48" />
            <rect x="42" y="76" width="76" height="10" rx="4" fill={ink} fillOpacity="0.2" />
            <rect x="126" y="76" width="44" height="10" rx="4" fill={ink} fillOpacity="0.14" />
            <circle cx="182" cy="70" r="14" fill={soft} stroke={accent} strokeWidth="2" />
          </svg>
        );
      case 'user-control':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            <path
              d="M90 54 C90 36 146 36 154 58 C160 76 142 90 116 90 H84"
              stroke={accent}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path d="M100 42 L86 55 L102 64" stroke={accent} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="150" y="28" width="44" height="22" rx="11" fill={soft} stroke={accent} strokeWidth="1.6" />
            <circle cx="183" cy="39" r="7" fill={accent} />
          </svg>
        );
      case 'context-awareness':
      default:
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            <rect x="42" y="28" width="96" height="62" rx="10" fill={surface} stroke={ink} strokeOpacity="0.18" strokeWidth="1.6" />
            <rect x="52" y="38" width="52" height="8" rx="4" fill={accent} fillOpacity="0.7" />
            <rect x="52" y="52" width="74" height="26" rx="6" fill={soft} />
            <rect x="152" y="36" width="42" height="58" rx="9" fill={surface} stroke={accent} strokeWidth="2" />
            <rect x="160" y="46" width="26" height="20" rx="5" fill={accent} fillOpacity="0.82" />
            <rect x="160" y="72" width="26" height="6" rx="3" fill={ink} fillOpacity="0.22" />
          </svg>
        );
    }
  };

  return (
    <div
      className={`relative flex h-36 lg:h-44 xl:h-48 w-full items-center justify-center overflow-hidden rounded-xl border border-black/[0.04] dark:border-white/[0.06] transition-all duration-300 ${palette.gradientClass}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 dark:via-white/[0.06] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="relative z-10 h-full w-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]">
        {renderArtwork()}
      </div>
    </div>
  );
}

export function AiCategoryEmblem({
  categoryId,
  dark = false,
  className = 'h-7 w-7',
}: {
  categoryId: AiCategoryId;
  dark?: boolean;
  className?: string;
}) {
  const stroke = dark ? '#F4F4F6' : '#0D0E11';

  switch (categoryId) {
    case 'probabilistic-foundation':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M4 21 C9 21 10 7 14 7 C18 7 19 21 24 21" stroke={dark ? '#6386FF' : '#2554FF'} strokeWidth="2" strokeLinecap="round" />
          <circle cx="14" cy="7" r="2.6" fill={dark ? '#6386FF' : '#2554FF'} />
          <line x1="4" y1="21" x2="24" y2="21" stroke={stroke} strokeOpacity="0.35" strokeWidth="1.5" />
        </svg>
      );
    case 'expectation-setting':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="5" width="20" height="18" rx="4" stroke={stroke} strokeOpacity="0.45" strokeWidth="1.6" />
          <line x1="8" y1="11" x2="20" y2="11" stroke={dark ? '#28B994' : '#0E7C61'} strokeWidth="2" strokeLinecap="round" />
          <line x1="8" y1="16" x2="15" y2="16" stroke={stroke} strokeOpacity="0.45" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'calibrated-trust':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M5 19 A9 9 0 0 1 23 19" stroke={stroke} strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
          <path d="M14 19 L19.5 11.5" stroke={dark ? '#E8A535' : '#C47B0E'} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="14" cy="19" r="2.6" fill={dark ? '#E8A535' : '#C47B0E'} />
        </svg>
      );
    case 'transparency':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="6" width="13" height="13" rx="3" stroke={stroke} strokeOpacity="0.45" strokeWidth="1.6" />
          <rect x="11" y="10" width="13" height="13" rx="3" fill={dark ? '#6386FF' : '#2554FF'} fillOpacity="0.22" stroke={dark ? '#6386FF' : '#2554FF'} strokeWidth="1.8" />
        </svg>
      );
    case 'control-agency':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <line x1="4" y1="9" x2="24" y2="9" stroke={stroke} strokeOpacity="0.35" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="10" cy="9" r="3" fill={dark ? '#28B994' : '#0E7C61'} />
          <line x1="4" y1="19" x2="24" y2="19" stroke={stroke} strokeOpacity="0.35" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="18" cy="19" r="3" fill={stroke} />
        </svg>
      );
    case 'graceful-failure':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M7 14 A7 7 0 1 1 14 21" stroke={dark ? '#F26B4B' : '#D94423'} strokeWidth="2" strokeLinecap="round" />
          <path d="M4.5 11.5 L7 14.5 L10 12" stroke={dark ? '#F26B4B' : '#D94423'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="14" cy="14" r="2.2" fill={stroke} fillOpacity="0.45" />
        </svg>
      );
    case 'co-creation':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <circle cx="11" cy="14" r="6.5" stroke={stroke} strokeOpacity="0.45" strokeWidth="1.7" />
          <circle cx="17" cy="14" r="6.5" fill={dark ? '#E8A535' : '#C47B0E'} fillOpacity="0.22" stroke={dark ? '#E8A535' : '#C47B0E'} strokeWidth="1.8" />
        </svg>
      );
    case 'responsible-autonomy':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M14 4 L22 7.5 V14 C22 19 18.5 22.5 14 24 C9.5 22.5 6 19 6 14 V7.5 L14 4 Z" stroke={dark ? '#F26B4B' : '#D94423'} strokeWidth="1.9" fill={dark ? '#F26B4B' : '#D94423'} fillOpacity="0.14" />
          <path d="M11 14 L13.2 16.2 L17.5 11.8" stroke={dark ? '#F26B4B' : '#D94423'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'sustained-reliance':
    default:
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M4 18 L10 13 L15 16 L24 8" stroke={dark ? '#6386FF' : '#2554FF'} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="24" cy="8" r="2.4" fill={dark ? '#6386FF' : '#2554FF'} />
          <line x1="4" y1="22" x2="24" y2="22" stroke={stroke} strokeOpacity="0.3" strokeWidth="1.5" />
        </svg>
      );
  }
}

export function AiTopicVisual({
  category,
  variantIndex,
  isDark = false,
}: {
  category: AiCategory;
  variantIndex: number;
  isDark?: boolean;
}) {
  const palette = isDark ? DARK_TONES[category.tone] : LIGHT_TONES[category.tone];
  const { accent, soft, ink, surface } = palette;
  const motif = variantIndex % 5;

  return (
    <div
      className={`relative flex h-32 lg:h-36 xl:h-40 w-full items-center justify-center overflow-hidden rounded-xl border border-black/[0.04] dark:border-white/[0.06] transition-all duration-300 ${palette.gradientClass}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 dark:via-white/[0.06] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="relative z-10 h-full w-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]">
        <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
          {motif === 0 && (
            <>
              <path
                d="M28 88 C68 88 86 28 120 28 C154 28 172 88 212 88"
                stroke={accent}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M28 88 C68 88 86 48 120 48 C154 48 172 88 212 88"
                fill={accent}
                fillOpacity="0.12"
              />
              <circle cx="120" cy="28" r="6" fill={accent} />
              <line x1="32" y1="88" x2="208" y2="88" stroke={ink} strokeOpacity="0.2" strokeWidth="1.5" />
            </>
          )}
          {motif === 1 && (
            <>
              <rect x="44" y="28" width="94" height="64" rx="10" fill={surface} stroke={ink} strokeOpacity="0.16" strokeWidth="1.5" />
              <rect x="56" y="40" width="52" height="7" rx="3.5" fill={accent} />
              <rect x="56" y="54" width="70" height="6" rx="3" fill={ink} fillOpacity="0.2" />
              <rect x="56" y="66" width="44" height="6" rx="3" fill={ink} fillOpacity="0.14" />
              <rect x="116" y="42" width="80" height="52" rx="10" fill={soft} stroke={accent} strokeWidth="1.8" />
              <circle cx="134" cy="68" r="8" fill={accent} />
              <rect x="148" y="62" width="36" height="6" rx="3" fill={accent} fillOpacity="0.7" />
              <rect x="148" y="72" width="24" height="5" rx="2.5" fill={ink} fillOpacity="0.24" />
            </>
          )}
          {motif === 2 && (
            <>
              <circle cx="96" cy="60" r="28" fill={surface} stroke={ink} strokeOpacity="0.2" strokeWidth="1.6" />
              <circle cx="144" cy="60" r="28" fill={soft} stroke={accent} strokeWidth="2" />
              <circle cx="120" cy="60" r="9" fill={accent} />
              <line x1="44" y1="60" x2="62" y2="60" stroke={ink} strokeOpacity="0.25" strokeWidth="2" strokeLinecap="round" />
              <line x1="178" y1="60" x2="196" y2="60" stroke={accent} strokeWidth="2" strokeLinecap="round" />
            </>
          )}
          {motif === 3 && (
            <>
              <rect x="44" y="34" width="152" height="14" rx="7" fill={soft} />
              <circle cx="96" cy="41" r="9" fill={accent} />
              <rect x="44" y="62" width="152" height="14" rx="7" fill={surface} stroke={ink} strokeOpacity="0.16" strokeWidth="1.4" />
              <circle cx="156" cy="69" r="9" fill={accent} fillOpacity="0.75" />
              <rect x="44" y="88" width="90" height="7" rx="3.5" fill={ink} fillOpacity="0.18" />
            </>
          )}
          {motif === 4 && (
            <>
              <rect x="40" y="72" width="26" height="24" rx="5" fill={soft} />
              <rect x="76" y="56" width="26" height="40" rx="5" fill={accent} fillOpacity="0.35" />
              <rect x="112" y="42" width="26" height="54" rx="5" fill={accent} fillOpacity="0.65" />
              <rect x="148" y="28" width="26" height="68" rx="5" fill={accent} />
              <circle cx="192" cy="36" r="10" fill={surface} stroke={accent} strokeWidth="2.5" />
              <path d="M188 36 L191 39 L197 33" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </>
          )}
        </svg>
      </div>
    </div>
  );
}
