import React from 'react';
import type { ChapterId } from '../data/lawsData';

interface LawVisualProps {
  lawId: string;
  chapterId: ChapterId;
  isDark?: boolean;
}

interface PaletteSpec {
  accent: string;
  soft: string;
  ink: string;
  surface: string;
  gradientClass: string;
}

const LIGHT_PALETTE: Record<ChapterId, PaletteSpec> = {
  decide: {
    accent: '#2554FF',
    soft: '#D9E3FF',
    ink: '#0D0E11',
    surface: '#FFFFFF',
    gradientClass: 'bg-gradient-to-br from-[#EEF2FF] via-[#F4F6FD] to-[#E2EAFF]',
  },
  perception: {
    accent: '#0E7C61',
    soft: '#CDEEE3',
    ink: '#0D0E11',
    surface: '#FFFFFF',
    gradientClass: 'bg-gradient-to-br from-[#ECF8F4] via-[#F3FAF7] to-[#D9F2E9]',
  },
  memory: {
    accent: '#D94423',
    soft: '#FCDCD4',
    ink: '#0D0E11',
    surface: '#FFFFFF',
    gradientClass: 'bg-gradient-to-br from-[#FDF1EE] via-[#FBF5F3] to-[#FADFD8]',
  },
  strategy: {
    accent: '#C47B0E',
    soft: '#FAE6C3',
    ink: '#0D0E11',
    surface: '#FFFFFF',
    gradientClass: 'bg-gradient-to-br from-[#FBF6EB] via-[#FAF7F0] to-[#F6E8CC]',
  },
};

const DARK_PALETTE: Record<ChapterId, PaletteSpec> = {
  decide: {
    accent: '#6386FF',
    soft: '#1F2C52',
    ink: '#F4F4F6',
    surface: '#191D29',
    gradientClass: 'bg-gradient-to-br from-[#141A2E] via-[#131622] to-[#1C2544]',
  },
  perception: {
    accent: '#28B994',
    soft: '#13372E',
    ink: '#F4F4F6',
    surface: '#16211F',
    gradientClass: 'bg-gradient-to-br from-[#10221E] via-[#121A19] to-[#16312B]',
  },
  memory: {
    accent: '#F26B4B',
    soft: '#3D1E19',
    ink: '#F4F4F6',
    surface: '#211817',
    gradientClass: 'bg-gradient-to-br from-[#261614] via-[#1B1415] to-[#361D18]',
  },
  strategy: {
    accent: '#E8A535',
    soft: '#3A2B14',
    ink: '#F4F4F6',
    surface: '#211D16',
    gradientClass: 'bg-gradient-to-br from-[#241D13] via-[#1A1713] to-[#332715]',
  },
};

export function LawVisual({ lawId, chapterId, isDark = false }: LawVisualProps) {
  const palette = isDark ? DARK_PALETTE[chapterId] : LIGHT_PALETTE[chapterId];

  const renderArtwork = () => {
    const { accent, soft, ink, surface } = palette;

    switch (lawId) {
      case 'hicks-law':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            {[40, 72, 104, 136, 168, 200].map((x) =>
              [34, 60, 86].map((y) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="5.5" fill={ink} fillOpacity={isDark ? 0.14 : 0.1} />
              ))
            )}
            <circle cx="120" cy="60" r="24" fill={accent} />
            <circle cx="120" cy="60" r="34" stroke={accent} strokeWidth="1.5" strokeOpacity="0.38" />
          </svg>
        );

      case 'fitts-law':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            <circle cx="52" cy="60" r="5" fill={ink} fillOpacity="0.3" />
            <line x1="64" y1="60" x2="112" y2="60" stroke={ink} strokeWidth="1.5" strokeDasharray="4 4" strokeOpacity="0.3" />
            <circle cx="158" cy="60" r="36" fill={soft} />
            <circle cx="158" cy="60" r="23" fill={accent} />
            <circle cx="158" cy="60" r="7" fill={surface} />
          </svg>
        );

      case 'jakobs-law':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            <rect x="34" y="28" width="52" height="64" rx="8" fill={surface} stroke={ink} strokeOpacity="0.16" strokeWidth="1.5" />
            <rect x="42" y="38" width="24" height="5" rx="2.5" fill={ink} fillOpacity="0.22" />
            <rect x="42" y="50" width="36" height="16" rx="4" fill={soft} />

            <rect x="94" y="28" width="52" height="64" rx="8" fill={surface} stroke={ink} strokeOpacity="0.16" strokeWidth="1.5" />
            <rect x="102" y="38" width="24" height="5" rx="2.5" fill={ink} fillOpacity="0.22" />
            <rect x="102" y="50" width="36" height="16" rx="4" fill={soft} />

            <rect x="154" y="28" width="52" height="64" rx="8" fill={accent} />
            <rect x="162" y="38" width="24" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.72" />
            <rect x="162" y="50" width="36" height="16" rx="4" fill="#FFFFFF" />
          </svg>
        );

      case 'doherty-threshold':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            <path d="M40 86C58 46 92 28 134 28" stroke={ink} strokeOpacity="0.18" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M58 88C74 56 102 42 138 42" stroke={accent} strokeOpacity="0.48" strokeWidth="3" strokeLinecap="round" />
            <path d="M78 90C92 66 114 56 146 56" stroke={accent} strokeWidth="4" strokeLinecap="round" />
            <circle cx="164" cy="56" r="16" fill={accent} />
            <path d="M188 56H204" stroke={ink} strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        );

      case 'teslers-law':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            <line x1="48" y1="80" x2="192" y2="80" stroke={ink} strokeWidth="2.5" strokeLinecap="round" />
            <polygon points="120,82 108,100 132,100" fill={ink} />
            <rect x="54" y="34" width="18" height="18" rx="3" fill={ink} fillOpacity="0.82" />
            <rect x="76" y="34" width="18" height="18" rx="3" fill={ink} fillOpacity="0.42" />
            <rect x="54" y="56" width="18" height="18" rx="3" fill={ink} fillOpacity="0.28" />
            <rect x="76" y="56" width="18" height="18" rx="3" fill={ink} fillOpacity="0.65" />
            <circle cx="168" cy="54" r="20" fill={accent} />
          </svg>
        );

      case 'postels-law':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            <rect x="38" y="28" width="16" height="16" rx="2" fill={ink} fillOpacity="0.45" transform="rotate(-12 46 36)" />
            <polygon points="48,54 58,72 38,72" fill={ink} fillOpacity="0.68" />
            <rect x="40" y="80" width="14" height="14" rx="7" fill={ink} fillOpacity="0.35" />

            <path d="M78 32L118 48V72L78 88Z" fill={soft} stroke={accent} strokeWidth="1.5" />

            <circle cx="148" cy="60" r="9" fill={accent} />
            <circle cx="174" cy="60" r="9" fill={accent} />
            <circle cx="200" cy="60" r="9" fill={accent} />
          </svg>
        );

      case 'law-of-proximity':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            {[56, 78].map((x) =>
              [42, 62, 82].map((y) => (
                <circle key={`a-${x}-${y}`} cx={x} cy={y} r="7.5" fill={accent} />
              ))
            )}
            {[160, 182].map((x) =>
              [42, 62, 82].map((y) => (
                <circle key={`b-${x}-${y}`} cx={x} cy={y} r="7.5" fill={ink} fillOpacity="0.72" />
              ))
            )}
          </svg>
        );

      case 'law-of-similarity':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            {[54, 88, 122, 156, 190].map((x, col) =>
              [36, 62, 88].map((y, row) => {
                const isAccent = row === 1;
                return isAccent ? (
                  <circle key={`${col}-${row}`} cx={x} cy={y} r="9" fill={accent} />
                ) : (
                  <rect
                    key={`${col}-${row}`}
                    x={x - 8}
                    y={y - 8}
                    width="16"
                    height="16"
                    rx="3"
                    fill={ink}
                    fillOpacity="0.18"
                  />
                );
              })
            )}
          </svg>
        );

      case 'law-of-common-region':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            <rect x="34" y="26" width="78" height="68" rx="14" fill={surface} stroke={accent} strokeWidth="2.2" />
            <circle cx="60" cy="60" r="8" fill={accent} />
            <circle cx="86" cy="60" r="8" fill={accent} />

            <rect x="128" y="26" width="78" height="68" rx="14" fill={surface} stroke={ink} strokeOpacity="0.25" strokeWidth="1.8" />
            <circle cx="154" cy="60" r="8" fill={ink} fillOpacity="0.72" />
            <circle cx="180" cy="60" r="8" fill={ink} fillOpacity="0.72" />
          </svg>
        );

      case 'law-of-pragnanz':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            <circle cx="96" cy="60" r="30" stroke={ink} strokeWidth="2.5" strokeOpacity="0.24" />
            <circle cx="144" cy="60" r="30" stroke={accent} strokeWidth="3" />
            <circle cx="120" cy="60" r="14" fill={accent} />
          </svg>
        );

      case 'law-of-uniform-connectedness':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            <line x1="56" y1="60" x2="184" y2="60" stroke={accent} strokeWidth="3.5" />
            <circle cx="56" cy="60" r="13" fill={accent} />
            <circle cx="120" cy="60" r="13" fill={surface} stroke={accent} strokeWidth="3.5" />
            <circle cx="184" cy="60" r="13" fill={accent} />
            <circle cx="56" cy="28" r="5" fill={ink} fillOpacity="0.2" />
            <circle cx="184" cy="92" r="5" fill={ink} fillOpacity="0.2" />
          </svg>
        );

      case 'millers-law':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            {[0, 1, 2].map((group) => (
              <g key={group}>
                <rect
                  x={32 + group * 64}
                  y="32"
                  width="48"
                  height="56"
                  rx="10"
                  fill={group === 1 ? accent : surface}
                  stroke={group === 1 ? accent : ink}
                  strokeOpacity={group === 1 ? 1 : 0.16}
                  strokeWidth="1.5"
                />
                {[0, 1, 2].map((dot) => (
                  <circle
                    key={dot}
                    cx={44 + group * 64 + dot * 12}
                    cy="60"
                    r="3.5"
                    fill={group === 1 ? '#FFFFFF' : ink}
                    fillOpacity={group === 1 ? 0.95 : 0.62}
                  />
                ))}
              </g>
            ))}
          </svg>
        );

      case 'serial-position-effect':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            <rect x="40" y="24" width="24" height="72" rx="6" fill={accent} />
            <rect x="76" y="48" width="20" height="48" rx="5" fill={ink} fillOpacity="0.18" />
            <rect x="110" y="58" width="20" height="38" rx="5" fill={ink} fillOpacity="0.13" />
            <rect x="144" y="48" width="20" height="48" rx="5" fill={ink} fillOpacity="0.18" />
            <rect x="176" y="24" width="24" height="72" rx="6" fill={accent} />
          </svg>
        );

      case 'von-restorff-effect':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            <circle cx="48" cy="60" r="14" fill={ink} fillOpacity="0.16" />
            <circle cx="84" cy="60" r="14" fill={ink} fillOpacity="0.16" />
            <circle cx="120" cy="60" r="14" fill={ink} fillOpacity="0.16" />
            <rect x="142" y="38" width="44" height="44" rx="12" fill={accent} />
            <circle cx="204" cy="60" r="14" fill={ink} fillOpacity="0.16" />
          </svg>
        );

      case 'zeigarnik-effect':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            <circle cx="120" cy="60" r="34" stroke={ink} strokeOpacity="0.15" strokeWidth="10" />
            <path
              d="M120 26 A34 34 0 1 1 88 72"
              stroke={accent}
              strokeWidth="10"
              strokeLinecap="round"
            />
            <circle cx="96" cy="40" r="5" fill={accent} />
          </svg>
        );

      case 'peak-end-rule':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            <path
              d="M36 86 C64 86 84 28 112 28 C140 28 156 80 176 74 C190 70 198 48 206 42"
              stroke={ink}
              strokeOpacity="0.28"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="112" cy="28" r="10" fill={accent} />
            <circle cx="206" cy="42" r="10" fill={accent} />
            <circle cx="36" cy="86" r="5" fill={ink} fillOpacity="0.32" />
          </svg>
        );

      case 'aesthetic-usability-effect':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            <rect x="48" y="22" width="144" height="76" rx="10" fill={surface} stroke={ink} strokeOpacity="0.16" strokeWidth="1.5" />
            <rect x="48" y="22" width="88" height="76" rx="10" fill={soft} />
            <circle cx="92" cy="60" r="24" fill={accent} />
            <rect x="148" y="42" width="32" height="6" rx="3" fill={ink} fillOpacity="0.72" />
            <rect x="148" y="56" width="24" height="5" rx="2.5" fill={ink} fillOpacity="0.28" />
            <rect x="148" y="68" width="28" height="5" rx="2.5" fill={ink} fillOpacity="0.28" />
          </svg>
        );

      case 'goal-gradient-effect':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            <rect x="42" y="76" width="16" height="18" rx="4" fill={ink} fillOpacity="0.18" />
            <rect x="70" y="66" width="18" height="28" rx="4" fill={ink} fillOpacity="0.28" />
            <rect x="102" y="52" width="20" height="42" rx="5" fill={accent} fillOpacity="0.58" />
            <rect x="136" y="36" width="22" height="58" rx="5" fill={accent} fillOpacity="0.82" />
            <rect x="172" y="22" width="26" height="72" rx="6" fill={accent} />
          </svg>
        );

      case 'occams-razor':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            <path
              d="M44 84 C68 24 98 104 124 34 C150 96 172 28 196 36"
              stroke={ink}
              strokeOpacity="0.18"
              strokeWidth="2.5"
              strokeDasharray="4 4"
              strokeLinecap="round"
            />
            <line x1="44" y1="84" x2="196" y2="36" stroke={accent} strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="44" cy="84" r="6" fill={ink} />
            <circle cx="196" cy="36" r="8" fill={accent} />
          </svg>
        );

      case 'pareto-principle':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            <rect x="38" y="30" width="124" height="60" rx="10" fill={ink} fillOpacity="0.12" />
            <rect x="170" y="30" width="34" height="60" rx="10" fill={accent} />
            <text x="84" y="65" fill={ink} fillOpacity="0.48" fontSize="14" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              80%
            </text>
          </svg>
        );

      case 'parkinsons-law':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            <circle cx="120" cy="60" r="36" fill={surface} stroke={ink} strokeOpacity="0.2" strokeWidth="2" />
            <path d="M120 60 L120 24 A36 36 0 0 1 156 60 Z" fill={accent} />
            <circle cx="120" cy="60" r="5" fill={ink} />
          </svg>
        );

      case 'choice-overload':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            {[42, 66, 90, 114, 138, 162, 186].map((x) =>
              [30, 52, 74, 96].map((y) => (
                <rect key={`${x}-${y}`} x={x} y={y} width="12" height="12" rx="3" fill={ink} fillOpacity={isDark ? 0.14 : 0.11} />
              ))
            )}
            <rect x="92" y="38" width="56" height="44" rx="10" fill={accent} />
            <polygon points="115,52 131,60 115,68" fill="#FFFFFF" />
          </svg>
        );

      case 'paradox-of-the-active-user':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            <rect x="40" y="30" width="44" height="60" rx="6" fill={surface} stroke={ink} strokeOpacity="0.18" strokeWidth="1.5" />
            <line x1="50" y1="46" x2="74" y2="46" stroke={ink} strokeOpacity="0.2" strokeWidth="2" />
            <line x1="50" y1="58" x2="70" y2="58" stroke={ink} strokeOpacity="0.2" strokeWidth="2" />
            <line x1="50" y1="70" x2="66" y2="70" stroke={ink} strokeOpacity="0.2" strokeWidth="2" />
            <path d="M98 60H126M118 52L126 60L118 68" stroke={ink} strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="142" y="28" width="58" height="64" rx="12" fill={accent} />
            <circle cx="171" cy="60" r="14" fill="#FFFFFF" />
          </svg>
        );

      case 'mental-model':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            <rect x="38" y="26" width="48" height="68" rx="8" fill={surface} stroke={ink} strokeOpacity="0.16" strokeWidth="1.5" />
            <rect x="46" y="38" width="32" height="14" rx="4" fill={soft} />
            <rect x="96" y="26" width="48" height="68" rx="8" fill={surface} stroke={accent} strokeWidth="2" />
            <rect x="104" y="38" width="32" height="22" rx="4" fill={accent} />
            <rect x="154" y="26" width="48" height="68" rx="8" fill={surface} stroke={ink} strokeOpacity="0.16" strokeWidth="1.5" />
            <rect x="162" y="38" width="32" height="14" rx="4" fill={ink} fillOpacity="0.18" />
          </svg>
        );

      case 'chunking':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            <rect x="34" y="42" width="46" height="36" rx="8" fill={accent} />
            <rect x="97" y="42" width="46" height="36" rx="8" fill={accent} fillOpacity="0.65" />
            <rect x="160" y="42" width="46" height="36" rx="8" fill={surface} stroke={accent} strokeWidth="2" />
          </svg>
        );

      case 'working-memory':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            <rect x="52" y="26" width="136" height="68" rx="12" fill={surface} stroke={ink} strokeOpacity="0.16" strokeWidth="1.5" />
            {[42, 60, 78].map((y, idx) => (
              <g key={y}>
                <circle cx="74" cy={y} r="5.5" fill={idx < 2 ? accent : ink} fillOpacity={idx < 2 ? 1 : 0.2} />
                <rect x="90" y={y - 3.5} width={idx === 0 ? 74 : idx === 1 ? 58 : 44} height="7" rx="3.5" fill={ink} fillOpacity={idx < 2 ? 0.65 : 0.2} />
              </g>
            ))}
          </svg>
        );

      case 'cognitive-load':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            <circle cx="120" cy="60" r="38" stroke={ink} strokeOpacity="0.14" strokeWidth="1.5" strokeDasharray="4 5" />
            <circle cx="120" cy="60" r="24" fill={soft} />
            <rect x="108" y="48" width="24" height="24" rx="6" fill={accent} />
          </svg>
        );

      case 'selective-attention':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            <rect x="34" y="28" width="32" height="64" rx="6" fill={ink} fillOpacity="0.08" />
            <rect x="174" y="28" width="32" height="64" rx="6" fill={ink} fillOpacity="0.08" />
            <rect x="80" y="24" width="80" height="72" rx="10" fill={surface} stroke={accent} strokeWidth="2.2" />
            <rect x="94" y="42" width="52" height="8" rx="4" fill={accent} />
            <rect x="94" y="58" width="44" height="5" rx="2.5" fill={ink} fillOpacity="0.3" />
            <rect x="94" y="70" width="36" height="5" rx="2.5" fill={ink} fillOpacity="0.2" />
          </svg>
        );

      case 'cognitive-bias':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            <circle cx="96" cy="60" r="28" fill={ink} fillOpacity="0.14" />
            <circle cx="144" cy="60" r="28" fill={accent} fillOpacity="0.88" />
            <circle cx="120" cy="60" r="10" fill={surface} />
          </svg>
        );

      case 'flow':
        return (
          <svg viewBox="0 0 240 120" fill="none" className="h-full w-full" aria-hidden="true">
            <path
              d="M32 76 C68 76 76 36 120 56 C164 76 172 34 208 42"
              stroke={accent}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M32 90 C68 90 76 50 120 70 C164 90 172 48 208 56"
              stroke={accent}
              strokeOpacity="0.28"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="208" cy="42" r="7" fill={accent} />
          </svg>
        );

      default:
        return null;
    }
  };

  return (
    <div
      className={`relative flex h-36 lg:h-44 xl:h-48 w-full items-center justify-center overflow-hidden rounded-xl border border-black/[0.04] dark:border-white/[0.06] transition-all duration-300 ${palette.gradientClass}`}
    >
      {/* Subtle diagonal satin light sheen on hover */}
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
