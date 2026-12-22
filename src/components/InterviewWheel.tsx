import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Eye,
  EyeOff,
  Maximize2,
  Mic,
  Minimize2,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  BEGINNER_SHORT_QUESTIONS,
  INTERVIEW_QUESTIONS,
  MNC_COMPANIES,
  getLocalDateKey,
  seededShuffle,
  type InterviewQuestion,
  type QuestionBankKey,
} from '../data/interviewData';
import { SENIOR_ALL_QUESTIONS } from '../data/seniorAllQuestions';
import { UX_LAWS } from '../data/lawsData';
import {
  playTimerComplete,
  playTimerStart,
  playWheelTick,
  playWheelWin,
} from '../utils/soundEffects';

const DAILY_REFRESH_STORAGE_KEY = 'ux_principle_mnc_pd_daily_spin_v4';

type CompanySelection = 'all' | QuestionBankKey;

interface GlassCardTheme {
  tintClass: string;
  accentLight: string;
  accentDark: string;
  motif: 'orbit' | 'grid' | 'arcs' | 'layers' | 'pulse';
}

// Clean architectural frosted-glass tints per top MNC and Beginner Short bank
const COMPANY_GLASS_THEMES: Record<QuestionBankKey, GlassCardTheme[]> = {
  Microsoft: [
    {
      tintClass:
        'bg-gradient-to-br from-white/95 via-[#E4F6F3]/92 to-[#CBECE6]/90 dark:from-[#142D2E]/95 dark:via-[#112527]/92 dark:to-[#0E1E21]/90',
      accentLight: '#0F766E',
      accentDark: '#5EEAD4',
      motif: 'grid',
    },
    {
      tintClass:
        'bg-gradient-to-br from-white/95 via-[#E8EBFF]/92 to-[#D4DAFF]/90 dark:from-[#1E2242]/95 dark:via-[#171B36]/92 dark:to-[#12162C]/90',
      accentLight: '#4F46E5',
      accentDark: '#9BA0FF',
      motif: 'layers',
    },
  ],
  Google: [
    {
      tintClass:
        'bg-gradient-to-br from-white/95 via-[#E6EEFF]/92 to-[#CFE0FF]/90 dark:from-[#1B2644]/95 dark:via-[#15203B]/92 dark:to-[#111930]/90',
      accentLight: '#2554FF',
      accentDark: '#7DA2FF',
      motif: 'orbit',
    },
    {
      tintClass:
        'bg-gradient-to-br from-white/95 via-[#EDF1F8]/92 to-[#DCE4F2]/90 dark:from-[#1B2336]/95 dark:via-[#151D2E]/92 dark:to-[#111726]/90',
      accentLight: '#1D4ED8',
      accentDark: '#93B4FF',
      motif: 'grid',
    },
  ],
  Meta: [
    {
      tintClass:
        'bg-gradient-to-br from-white/95 via-[#E5EEFF]/92 to-[#CCDEFF]/90 dark:from-[#1A2542]/95 dark:via-[#141E38]/92 dark:to-[#10182E]/90',
      accentLight: '#1E40AF',
      accentDark: '#82A8FF',
      motif: 'arcs',
    },
    {
      tintClass:
        'bg-gradient-to-br from-white/95 via-[#EAF0FC]/92 to-[#D6E3FA]/90 dark:from-[#1B243B]/95 dark:via-[#151D31]/92 dark:to-[#111829]/90',
      accentLight: '#2563EB',
      accentDark: '#7CA6FF',
      motif: 'layers',
    },
  ],
  Tesla: [
    {
      tintClass:
        'bg-gradient-to-br from-white/95 via-[#FCECE4]/92 to-[#F5D6C7]/90 dark:from-[#30201D]/95 dark:via-[#261A19]/92 dark:to-[#1E1517]/90',
      accentLight: '#C9633B',
      accentDark: '#F2A37E',
      motif: 'pulse',
    },
    {
      tintClass:
        'bg-gradient-to-br from-white/95 via-[#F7ECE6]/92 to-[#ECD7CC]/90 dark:from-[#262027]/95 dark:via-[#1E1A22]/92 dark:to-[#17151C]/90',
      accentLight: '#B45309',
      accentDark: '#F09D78',
      motif: 'arcs',
    },
  ],
  Nvidia: [
    {
      tintClass:
        'bg-gradient-to-br from-white/95 via-[#FAF2DC]/92 to-[#F1E1B8]/90 dark:from-[#2B2719]/95 dark:via-[#221F16]/92 dark:to-[#1B1913]/90',
      accentLight: '#B47A12',
      accentDark: '#F2C15A',
      motif: 'orbit',
    },
    {
      tintClass:
        'bg-gradient-to-br from-white/95 via-[#E9F5E5]/92 to-[#D2EACA]/90 dark:from-[#1B2B1F]/95 dark:via-[#152319]/92 dark:to-[#111C15]/90',
      accentLight: '#15803D',
      accentDark: '#86EFAC',
      motif: 'pulse',
    },
  ],
  Beginner: [
    {
      tintClass:
        'bg-gradient-to-br from-white/95 via-[#E5F7F1]/92 to-[#CBECE0]/90 dark:from-[#142C29]/95 dark:via-[#112423]/92 dark:to-[#0E1D1E]/90',
      accentLight: '#0D9488',
      accentDark: '#5EEAD4',
      motif: 'orbit',
    },
    {
      tintClass:
        'bg-gradient-to-br from-white/95 via-[#FCEEE6]/92 to-[#F5D9CA]/90 dark:from-[#2F211E]/95 dark:via-[#251B1A]/92 dark:to-[#1C1516]/90',
      accentLight: '#D96B43',
      accentDark: '#F2A37E',
      motif: 'arcs',
    },
  ],
  SeniorAll: [
    {
      tintClass:
        'bg-gradient-to-br from-white/95 via-[#E8EDFF]/92 to-[#D2DCFF]/90 dark:from-[#1C2442]/95 dark:via-[#161D36]/92 dark:to-[#11172B]/90',
      accentLight: '#1D4ED8',
      accentDark: '#82A8FF',
      motif: 'orbit',
    },
    {
      tintClass:
        'bg-gradient-to-br from-white/95 via-[#E4F5F2]/92 to-[#CAEAE4]/90 dark:from-[#142B2C]/95 dark:via-[#102325]/92 dark:to-[#0D1B1E]/90',
      accentLight: '#0F766E',
      accentDark: '#5EEAD4',
      motif: 'grid',
    },
    {
      tintClass:
        'bg-gradient-to-br from-white/95 via-[#FBF0E4]/92 to-[#F4DEC6]/90 dark:from-[#2E2219]/95 dark:via-[#241B15]/92 dark:to-[#1C1512]/90',
      accentLight: '#B45309',
      accentDark: '#F2BA6A',
      motif: 'layers',
    },
  ],
};

function CardGeometricMotif({
  motif,
  color,
}: {
  motif: GlassCardTheme['motif'];
  color: string;
}) {
  return (
    <svg
      viewBox="0 0 80 44"
      className="h-9 w-16 lg:h-11 lg:w-20 xl:h-12 xl:w-[88px] opacity-80"
      fill="none"
      aria-hidden="true"
    >
      {motif === 'orbit' && (
        <>
          <circle cx="22" cy="22" r="15" stroke={color} strokeWidth="1.5" />
          <circle
            cx="22"
            cy="22"
            r="7"
            stroke={color}
            strokeWidth="1.4"
            strokeDasharray="3 3"
          />
          <circle cx="37" cy="22" r="2.8" fill={color} />
          <line
            x1="46"
            y1="22"
            x2="72"
            y2="22"
            stroke={color}
            strokeWidth="1.4"
            strokeOpacity="0.6"
          />
        </>
      )}
      {motif === 'grid' && (
        <>
          <rect
            x="6"
            y="8"
            width="12"
            height="12"
            rx="2.5"
            fill={color}
            fillOpacity="0.88"
          />
          <rect
            x="22"
            y="8"
            width="12"
            height="12"
            rx="2.5"
            stroke={color}
            strokeWidth="1.4"
          />
          <rect
            x="6"
            y="24"
            width="12"
            height="12"
            rx="2.5"
            stroke={color}
            strokeWidth="1.4"
          />
          <rect
            x="22"
            y="24"
            width="28"
            height="12"
            rx="2.5"
            fill={color}
            fillOpacity="0.3"
          />
        </>
      )}
      {motif === 'arcs' && (
        <>
          <path
            d="M8 34C14 14 32 14 38 34"
            stroke={color}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M22 34C28 18 46 18 52 34"
            stroke={color}
            strokeWidth="1.5"
            strokeOpacity="0.6"
            strokeLinecap="round"
          />
          <circle cx="23" cy="14" r="2.6" fill={color} />
        </>
      )}
      {motif === 'layers' && (
        <>
          <rect
            x="8"
            y="9"
            width="42"
            height="7"
            rx="3.5"
            fill={color}
            fillOpacity="0.9"
          />
          <rect
            x="8"
            y="20"
            width="30"
            height="7"
            rx="3.5"
            fill={color}
            fillOpacity="0.52"
          />
          <rect
            x="8"
            y="31"
            width="20"
            height="7"
            rx="3.5"
            fill={color}
            fillOpacity="0.28"
          />
        </>
      )}
      {motif === 'pulse' && (
        <>
          <path
            d="M6 26H19L25 12L33 34L40 20L46 26H70"
            stroke={color}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="25" cy="12" r="2.6" fill={color} />
        </>
      )}
    </svg>
  );
}

const SPEAKING_PRESETS = [
  { label: '1 min', seconds: 60 },
  { label: '2 min', seconds: 120 },
  { label: '3 min', seconds: 180 },
  { label: '5 min', seconds: 300 },
];

interface StoredDailySeed {
  dateKey: string;
  manualRefreshCount: number;
}

function loadDailySeed(): StoredDailySeed {
  const todayKey = getLocalDateKey();
  try {
    const raw = window.localStorage.getItem(DAILY_REFRESH_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StoredDailySeed>;
      if (parsed.dateKey === todayKey) {
        return {
          dateKey: todayKey,
          manualRefreshCount:
            typeof parsed.manualRefreshCount === 'number'
              ? parsed.manualRefreshCount
              : 0,
        };
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return { dateKey: todayKey, manualRefreshCount: 0 };
}

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function normalizeSignedAngle(deg: number): number {
  let a = ((deg % 360) + 360) % 360;
  if (a > 180) a -= 360;
  return a;
}

interface InterviewWheelProps {
  onOpenLaw: (lawId: string) => void;
}

export function InterviewWheel({ onOpenLaw }: InterviewWheelProps) {
  const [selectedCompany, setSelectedCompany] =
    useState<CompanySelection>('all');
  const [dailySeed, setDailySeed] = useState<StoredDailySeed>(loadDailySeed);
  const [isUpdatingDeck, setIsUpdatingDeck] = useState(false);

  // Persist daily refresh counter per calendar day
  useEffect(() => {
    try {
      window.localStorage.setItem(
        DAILY_REFRESH_STORAGE_KEY,
        JSON.stringify(dailySeed)
      );
    } catch {
      // Ignore storage write errors
    }
  }, [dailySeed]);

  // Automatic daily rollover check if tab stays open across midnight
  useEffect(() => {
    const checkRollover = () => {
      const todayKey = getLocalDateKey();
      setDailySeed((prev) =>
        prev.dateKey === todayKey
          ? prev
          : { dateKey: todayKey, manualRefreshCount: 0 }
      );
    };
    const interval = window.setInterval(checkRollover, 60_000);
    window.addEventListener('focus', checkRollover);
    document.addEventListener('visibilitychange', checkRollover);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener('focus', checkRollover);
      document.removeEventListener('visibilitychange', checkRollover);
    };
  }, []);

  // Pool of questions: "All" pulls random senior-level PD/UX questions across industries; company tabs & Beginner Short stay unchanged
  const activePool = useMemo(() => {
    if (selectedCompany === 'Beginner') return BEGINNER_SHORT_QUESTIONS;
    if (selectedCompany === 'all') return SENIOR_ALL_QUESTIONS;
    return INTERVIEW_QUESTIONS.filter((q) => q.company === selectedCompany);
  }, [selectedCompany]);

  // Daily-shuffled ring deck. Selecting "All" randomly mixes senior-level cross-industry questions; clicking Update pulls a fresh set.
  const deckCards = useMemo<InterviewQuestion[]>(() => {
    const ringSize = Math.min(10, activePool.length);
    const cycleNumber = Math.floor(
      (dailySeed.manualRefreshCount * ringSize) / Math.max(1, activePool.length)
    );
    const fullShuffled = seededShuffle(
      activePool,
      `pd-daily-${selectedCompany}-${dailySeed.dateKey}-cycle-${cycleNumber}-rev-${dailySeed.manualRefreshCount}`
    );
    return fullShuffled.slice(0, ringSize);
  }, [activePool, dailySeed, selectedCompany]);

  const cardCount = deckCards.length;
  const stepAngle = cardCount > 0 ? 360 / cardCount : 360;

  // Carousel 3D physics state
  const [carouselAngle, setCarouselAngle] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [mouseTilt, setMouseTilt] = useState({ x: -7, y: 0, z: 0 });
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [frontIndex, setFrontIndex] = useState(0);
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);
  const [answerRevealed, setAnswerRevealed] = useState(false);

  // Dedicated Speaking practice timer
  const [speakingDuration, setSpeakingDuration] = useState(120);
  const [speakingRemaining, setSpeakingRemaining] = useState(120);
  const [timerRunning, setTimerRunning] = useState(false);
  const [isTimerMaximized, setIsTimerMaximized] = useState(false);

  // Responsive 3D cylinder radius
  const [cylinderRadius, setCylinderRadius] = useState(218);

  const angleRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const wheelSnapTimerRef = useRef<number | null>(null);
  const soundEnabledRef = useRef(soundEnabled);
  const lastIndexRef = useRef(0);
  const targetTiltRef = useRef({ x: -7, y: 0, z: 0 });
  const currentTiltRef = useRef({ x: -7, y: 0, z: 0 });
  const dragRef = useRef({
    active: false,
    pointerId: null as number | null,
    lastX: 0,
    lastTime: 0,
    totalMove: 0,
    velocityDegPerMs: 0,
    lastBucket: 0,
    suppressClick: false,
  });

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  // Follow mouse in 3D strictly while spinning; stop immediately & smoothly level out once spin ends
  useEffect(() => {
    if (!isSpinning) {
      if (!isDragging) {
        targetTiltRef.current = { x: -7, y: 0, z: 0 };
        currentTiltRef.current = { x: -7, y: 0, z: 0 };
        setMouseTilt({ x: -7, y: 0, z: 0 });
      }
      return;
    }

    const handlePointerMove = (event: PointerEvent) => {
      const nx = Math.max(-1, Math.min(1, (event.clientX / window.innerWidth - 0.5) * 2));
      const ny = Math.max(-1, Math.min(1, (event.clientY / window.innerHeight - 0.5) * 2));
      targetTiltRef.current = {
        x: -7 - ny * 22,
        y: nx * 26,
        z: nx * 6,
      };
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [isSpinning, isDragging]);

  useEffect(() => {
    const updateRadius = () => {
      const width = window.innerWidth;
      const mobile = width < 640;
      const desktopLg = width >= 1024 && width < 1280;
      const desktopXl = width >= 1280;
      if (cardCount <= 3) {
        setCylinderRadius(mobile ? 102 : desktopXl ? 200 : desktopLg ? 186 : 148);
      } else if (cardCount <= 6) {
        setCylinderRadius(mobile ? 114 : desktopXl ? 242 : desktopLg ? 224 : 178);
      } else {
        setCylinderRadius(mobile ? 190 : desktopXl ? 308 : desktopLg ? 282 : 224);
      }
    };
    updateRadius();
    window.addEventListener('resize', updateRadius);
    return () => window.removeEventListener('resize', updateRadius);
  }, [cardCount]);

  // Reset carousel cleanly when filters or daily deck update
  useEffect(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (wheelSnapTimerRef.current !== null) {
      window.clearTimeout(wheelSnapTimerRef.current);
      wheelSnapTimerRef.current = null;
    }
    angleRef.current = 0;
    lastIndexRef.current = 0;
    dragRef.current.active = false;
    setIsDragging(false);
    setCarouselAngle(0);
    setFrontIndex(0);
    setActiveQuestionIndex(0);
    setIsSpinning(false);
    setAnswerRevealed(false);
    setTimerRunning(false);
    setSpeakingRemaining(speakingDuration);
  }, [deckCards, speakingDuration]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (wheelSnapTimerRef.current !== null) {
        window.clearTimeout(wheelSnapTimerRef.current);
      }
    };
  }, []);

  // Allow Escape key to exit maximized timer mode & prevent background scroll while maximized
  useEffect(() => {
    if (!isTimerMaximized) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsTimerMaximized(false);
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isTimerMaximized]);

  // Countdown tick effect
  useEffect(() => {
    if (!timerRunning) return;

    const interval = window.setInterval(() => {
      setSpeakingRemaining((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          if (soundEnabledRef.current) playTimerComplete();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [timerRunning]);

  const animateToAngle = useCallback(
    (endAngle: number, durationMs: number, playWinSound: boolean) => {
      if (cardCount <= 1) return;

      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }

      setIsSpinning(true);

      const startAngle = angleRef.current;
      const totalDelta = endAngle - startAngle;
      const targetIdx =
        ((Math.round(-endAngle / stepAngle) % cardCount) + cardCount) %
        cardCount;

      const startTime = performance.now();
      let lastBucket = Math.round(-startAngle / stepAngle);

      const animate = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / Math.max(120, durationMs));
        const eased = 1 - Math.pow(1 - t, 4);
        const current = startAngle + totalDelta * eased;

        angleRef.current = current;
        setCarouselAngle(current);

        // Smoothly interpolate 3D carousel orientation toward live mouse movement while spinning
        const lerp = 0.14;
        const curr = currentTiltRef.current;
        const tgt = targetTiltRef.current;
        curr.x += (tgt.x - curr.x) * lerp;
        curr.y += (tgt.y - curr.y) * lerp;
        curr.z += (tgt.z - curr.z) * lerp;
        setMouseTilt({ x: curr.x, y: curr.y, z: curr.z });

        const currentBucket = Math.round(-current / stepAngle);
        if (currentBucket !== lastBucket) {
          lastBucket = currentBucket;
          const velocityRatio = Math.pow(1 - t, 2);
          if (soundEnabledRef.current) {
            playWheelTick(velocityRatio);
          }
          const rawFrontIdx =
            ((currentBucket % cardCount) + cardCount) % cardCount;
          setFrontIndex(rawFrontIdx);
        }

        if (t < 1) {
          rafRef.current = requestAnimationFrame(animate);
        } else {
          rafRef.current = null;
          angleRef.current = endAngle;
          setCarouselAngle(endAngle);
          targetTiltRef.current = { x: -7, y: 0, z: 0 };
          currentTiltRef.current = { x: -7, y: 0, z: 0 };
          setMouseTilt({ x: -7, y: 0, z: 0 });
          setIsSpinning(false);
          lastIndexRef.current = targetIdx;
          setFrontIndex(targetIdx);
          setActiveQuestionIndex(targetIdx);
          setTimerRunning(false);
          setAnswerRevealed(false);
          setSpeakingRemaining(speakingDuration);
          if (playWinSound && soundEnabledRef.current) {
            playWheelWin();
          }
        }
      };

      rafRef.current = requestAnimationFrame(animate);
    },
    [cardCount, speakingDuration, stepAngle]
  );

  const spinToTargetIndex = useCallback(
    (targetIdx: number, extraRevolutions: number, durationMs: number) => {
      if (isSpinning || cardCount <= 1) return;

      const startAngle = angleRef.current;
      const desiredMod = ((-targetIdx * stepAngle) % 360 + 360) % 360;
      const currentMod = ((startAngle % 360) + 360) % 360;

      let backwardDelta = desiredMod - currentMod;
      if (backwardDelta >= 0) backwardDelta -= 360;
      const totalDelta = backwardDelta - extraRevolutions * 360;
      const endAngle = startAngle + totalDelta;

      animateToAngle(endAngle, durationMs, true);
    },
    [animateToAngle, cardCount, isSpinning, stepAngle]
  );

  const handleSpinRandom = useCallback(() => {
    if (isSpinning) return;
    if (cardCount <= 1) {
      if (soundEnabledRef.current) playWheelWin();
      return;
    }
    const eligible = deckCards
      .map((_, idx) => idx)
      .filter((idx) => idx !== lastIndexRef.current);
    const chosenIdx =
      eligible[Math.floor(Math.random() * eligible.length)] ?? 0;
    const extraRevs = 2 + Math.floor(Math.random() * 2);
    spinToTargetIndex(chosenIdx, extraRevs, 3200);
  }, [cardCount, deckCards, isSpinning, spinToTargetIndex]);

  // Direct mouse / touch drag & flick spinning on the 3D carousel stage
  const handleCarouselPointerDown = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (cardCount <= 1) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      setIsSpinning(false);
    }
    if (wheelSnapTimerRef.current !== null) {
      window.clearTimeout(wheelSnapTimerRef.current);
      wheelSnapTimerRef.current = null;
    }

    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Ignore capture errors
    }

    dragRef.current = {
      active: true,
      pointerId: event.pointerId,
      lastX: event.clientX,
      lastTime: performance.now(),
      totalMove: 0,
      velocityDegPerMs: 0,
      lastBucket: Math.round(-angleRef.current / stepAngle),
      suppressClick: false,
    };
  };

  const handleCarouselPointerMove = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    const drag = dragRef.current;
    if (!drag.active) return;

    const now = performance.now();
    const dx = event.clientX - drag.lastX;
    const dt = Math.max(4, now - drag.lastTime);
    drag.lastX = event.clientX;
    drag.lastTime = now;
    drag.totalMove += Math.abs(dx);

    if (drag.totalMove > 5) {
      if (!isDragging) setIsDragging(true);
      drag.suppressClick = true;
    }

    if (drag.totalMove <= 5) return;

    const deltaDeg = dx * 0.48;
    const nextAngle = angleRef.current + deltaDeg;
    angleRef.current = nextAngle;
    setCarouselAngle(nextAngle);

    const instantVelocity = deltaDeg / dt;
    drag.velocityDegPerMs = drag.velocityDegPerMs * 0.6 + instantVelocity * 0.4;

    // Subtle tactile 3D tilt while spinning with mouse drag
    const nx = Math.max(
      -1,
      Math.min(1, (event.clientX / window.innerWidth - 0.5) * 2)
    );
    const ny = Math.max(
      -1,
      Math.min(1, (event.clientY / window.innerHeight - 0.5) * 2)
    );
    const tilt = {
      x: -7 - ny * 16,
      y: nx * 18,
      z: Math.max(-5, Math.min(5, deltaDeg * 0.3)),
    };
    targetTiltRef.current = tilt;
    currentTiltRef.current = tilt;
    setMouseTilt(tilt);

    const bucket = Math.round(-nextAngle / stepAngle);
    if (bucket !== drag.lastBucket) {
      drag.lastBucket = bucket;
      const frontIdx = ((bucket % cardCount) + cardCount) % cardCount;
      setFrontIndex(frontIdx);
      if (soundEnabledRef.current) {
        playWheelTick(Math.min(1, Math.abs(drag.velocityDegPerMs) * 1.4 + 0.2));
      }
    }
  };

  const handleCarouselPointerEnd = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    const drag = dragRef.current;
    if (!drag.active) return;

    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      // Ignore capture errors
    }

    drag.active = false;
    setIsDragging(false);

    if (drag.totalMove <= 5) {
      drag.suppressClick = false;
      return;
    }

    const now = performance.now();
    const isFreshFlick = now - drag.lastTime < 95;
    const velocity = isFreshFlick ? drag.velocityDegPerMs : 0;

    if (Math.abs(velocity) > 0.14) {
      // Launch momentum spin in the flick direction and snap cleanly onto a card
      const throwDeg = Math.max(-1440, Math.min(1440, velocity * 620));
      const projected = angleRef.current + throwDeg;
      const snappedAngle = Math.round(projected / stepAngle) * stepAngle;
      const travelDeg = Math.abs(snappedAngle - angleRef.current);
      const durationMs = Math.min(2600, Math.max(850, 720 + travelDeg * 1.6));
      animateToAngle(snappedAngle, durationMs, true);
    } else {
      // Gently snap to the nearest centered card
      const snappedAngle = Math.round(angleRef.current / stepAngle) * stepAngle;
      animateToAngle(snappedAngle, 420, true);
    }

    window.setTimeout(() => {
      dragRef.current.suppressClick = false;
    }, 60);
  };

  // Support horizontal trackpad swipe or Shift + mouse wheel spinning on the stage
  const handleCarouselWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    if (cardCount <= 1 || dragRef.current.active) return;

    const useHorizontal =
      Math.abs(event.deltaX) > Math.abs(event.deltaY) &&
      Math.abs(event.deltaX) > 2;
    const useShiftWheel = event.shiftKey && Math.abs(event.deltaY) > 2;

    if (!useHorizontal && !useShiftWheel) return;

    event.preventDefault();

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      setIsSpinning(false);
    }

    const rawDelta = useHorizontal ? event.deltaX : event.deltaY;
    const nextAngle = angleRef.current - rawDelta * 0.28;
    const prevBucket = Math.round(-angleRef.current / stepAngle);
    const nextBucket = Math.round(-nextAngle / stepAngle);

    angleRef.current = nextAngle;
    setCarouselAngle(nextAngle);

    if (nextBucket !== prevBucket) {
      const frontIdx = ((nextBucket % cardCount) + cardCount) % cardCount;
      setFrontIndex(frontIdx);
      if (soundEnabledRef.current) {
        playWheelTick(0.45);
      }
    }

    if (wheelSnapTimerRef.current !== null) {
      window.clearTimeout(wheelSnapTimerRef.current);
    }
    wheelSnapTimerRef.current = window.setTimeout(() => {
      const snappedAngle = Math.round(angleRef.current / stepAngle) * stepAngle;
      animateToAngle(snappedAngle, 380, true);
    }, 140);
  };

  const handleManualUpdateQuestions = () => {
    if (isSpinning) return;
    setIsUpdatingDeck(true);
    setDailySeed((prev) => ({
      dateKey: getLocalDateKey(),
      manualRefreshCount: prev.manualRefreshCount + 1,
    }));
    if (soundEnabledRef.current) {
      playWheelTick(0.8);
    }
    window.setTimeout(() => setIsUpdatingDeck(false), 420);
  };

  const handleSelectCardDirectly = (targetIdx: number) => {
    if (dragRef.current.suppressClick || isSpinning || isDragging) {
      return;
    }
    setActiveQuestionIndex(targetIdx);
    setTimerRunning(false);
    setAnswerRevealed(false);
    setSpeakingRemaining(speakingDuration);

    if (targetIdx !== frontIndex) {
      spinToTargetIndex(targetIdx, 0, 720);
    } else if (soundEnabledRef.current) {
      playWheelTick(0.75);
    }
  };

  const handleToggleTimer = () => {
    if (speakingRemaining === 0) {
      setSpeakingRemaining(speakingDuration);
    }
    setTimerRunning((prev) => {
      if (!prev && soundEnabledRef.current) {
        playTimerStart();
      }
      return !prev;
    });
  };

  const handleResetCurrentTimer = () => {
    setTimerRunning(false);
    setSpeakingRemaining(speakingDuration);
  };

  const handleSelectPreset = (seconds: number) => {
    setTimerRunning(false);
    setSpeakingDuration(seconds);
    setSpeakingRemaining(seconds);
  };

  const safeFrontIdx = Math.min(frontIndex, Math.max(0, cardCount - 1));
  const safeActiveQuestionIdx = Math.min(
    activeQuestionIndex,
    Math.max(0, cardCount - 1)
  );
  const selectedQuestion =
    deckCards[safeActiveQuestionIdx] ?? INTERVIEW_QUESTIONS[0];

  const currentDuration = speakingDuration;
  const currentRemaining = speakingRemaining;
  const progressRatio =
    currentDuration > 0
      ? Math.max(0, Math.min(1, currentRemaining / currentDuration))
      : 0;
  const elapsedRatio = 1 - progressRatio;

  const timerStatusLabel =
    currentRemaining === 0
      ? 'Time Complete'
      : timerRunning
      ? 'Running'
      : currentRemaining < currentDuration
      ? 'Paused'
      : 'Ready';

  const activeGuidanceCue =
    elapsedRatio < 0.25
      ? 'Open with your clear thesis & key framing assumptions'
      : elapsedRatio < 0.78
      ? 'Walk cleanly through interaction craft & system trade-offs'
      : 'Close with measurable KPIs & long-term guardrails';

  const relatedLaws = useMemo(
    () =>
      selectedQuestion.relatedLawIds
        .map((id) => UX_LAWS.find((law) => law.id === id))
        .filter((law): law is (typeof UX_LAWS)[number] => Boolean(law)),
    [selectedQuestion]
  );

  return (
    <div className="mx-auto max-w-[960px] lg:max-w-[1280px] xl:max-w-[1380px]">
      {/* Clean Top Header: Top MNC Selector + Focused Topic */}
      <div className="flex flex-col items-center text-center">
        {/* Compact Top MNC & Beginner Short Selector */}
        <div
          role="tablist"
          aria-label="Select interview question set"
          className="relative mb-5 flex w-full max-w-full flex-nowrap items-center justify-start gap-1 overflow-x-auto no-scrollbar overscroll-x-contain touch-pan-x sm:w-auto sm:flex-wrap sm:justify-center sm:overflow-visible sm:overscroll-auto rounded-full bg-white/85 dark:bg-[#171C29]/90 border border-slate-900/[0.08] dark:border-white/10 shadow-[0_4px_16px_-8px_rgba(15,23,42,0.12)] dark:shadow-none p-1 backdrop-blur-md"
        >
          {(['all', ...MNC_COMPANIES] as CompanySelection[]).map((company) => {
            const active = selectedCompany === company;
            return (
              <button
                key={company}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={(e) => {
                  setSelectedCompany(company);
                  if (window.innerWidth < 640) {
                    e.currentTarget.scrollIntoView({
                      behavior: 'smooth',
                      inline: 'center',
                      block: 'nearest',
                    });
                  }
                }}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF] ${
                  active
                    ? 'text-white dark:text-[#0D0E11]'
                    : 'text-slate-600 dark:text-slate-400 hover:text-[#0D0E11] dark:hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="mncCompanySelectorPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#0D0E11] dark:bg-white shadow-xs"
                  />
                )}
                <span className="relative z-10">
                  {company === 'all' ? 'All' : company}
                </span>
              </button>
            );
          })}

          <span
            aria-hidden="true"
            className="mx-0.5 hidden sm:inline-block h-4 w-px bg-slate-900/12 dark:bg-white/15"
          />

          <button
            type="button"
            role="tab"
            aria-selected={selectedCompany === 'Beginner'}
            onClick={(e) => {
              setSelectedCompany('Beginner');
              if (window.innerWidth < 640) {
                e.currentTarget.scrollIntoView({
                  behavior: 'smooth',
                  inline: 'center',
                  block: 'nearest',
                });
              }
            }}
            className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF] ${
              selectedCompany === 'Beginner'
                ? 'text-white dark:text-[#0D0E11]'
                : 'text-slate-600 dark:text-slate-400 hover:text-[#0D0E11] dark:hover:text-white'
            }`}
          >
            {selectedCompany === 'Beginner' && (
              <motion.span
                layoutId="mncCompanySelectorPill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full bg-[#0D0E11] dark:bg-white shadow-xs"
              />
            )}
            <span className="relative z-10">Beginner Short</span>
          </button>
          <span aria-hidden="true" className="w-px shrink-0 sm:hidden" />
        </div>

        {/* Focused Selected Question Topic Title Above the 3D Cards */}
        <h1
          id="interview-section-heading"
          className="font-display text-2xl sm:text-3xl md:text-[2.1rem] font-bold tracking-[-0.03em] text-[#0D0E11] dark:text-white text-balance"
        >
          {selectedQuestion.topic}
        </h1>

        <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300">
          <span className="font-semibold text-[#0D0E11] dark:text-white">
            {selectedQuestion.productArea}
          </span>
          <span aria-hidden="true" className="text-slate-400">
            ·
          </span>
          <span className="font-mono text-xs text-[#C2653E] dark:text-[#F0AA89]">
            {selectedQuestion.level}
          </span>
          <span aria-hidden="true" className="text-slate-400">
            ·
          </span>
          <span>{selectedQuestion.roleTitle}</span>
          <span aria-hidden="true" className="text-slate-400">
            ·
          </span>
          <span className="text-slate-500 dark:text-slate-400">
            {selectedQuestion.roundType}
          </span>
        </div>
      </div>

      {/* Signature 3D Cylindrical Spinning Monograph Card Carousel (click/drag/flick with mouse to spin) */}
      <div
        onPointerDown={handleCarouselPointerDown}
        onPointerMove={handleCarouselPointerMove}
        onPointerUp={handleCarouselPointerEnd}
        onPointerCancel={handleCarouselPointerEnd}
        onWheel={handleCarouselWheel}
        className={`relative mx-auto mt-3 flex h-[272px] sm:h-[312px] lg:h-[388px] xl:h-[420px] w-full max-w-[740px] lg:max-w-[1120px] xl:max-w-[1240px] items-center justify-center select-none overflow-x-clip sm:overflow-visible touch-pan-y ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{ perspective: '1320px' }}
      >
        {/* Soft ambient studio shadow under the floating 3D ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-5 left-1/2 h-11 lg:h-14 w-[280px] sm:w-[470px] lg:w-[680px] xl:w-[760px] -translate-x-1/2 rounded-full bg-slate-900/[0.13] dark:bg-black/50 blur-2xl"
        />

        {/* 3D Orbiting Ring Container */}
        <div
          className="relative h-[168px] w-[116px] sm:h-[184px] sm:w-[128px] lg:h-[224px] lg:w-[156px] xl:h-[242px] xl:w-[168px]"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateX(${mouseTilt.x.toFixed(2)}deg) rotateY(${mouseTilt.y.toFixed(2)}deg) rotateZ(${mouseTilt.z.toFixed(2)}deg)`,
            transition:
              isSpinning || isDragging
                ? 'none'
                : 'transform 520ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {deckCards.map((card, idx) => {
            const worldAngle = idx * stepAngle + carouselAngle;
            const signedAngle = normalizeSignedAngle(worldAngle);
            const rad = (signedAngle * Math.PI) / 180;
            const depth = Math.cos(rad); // 1 = front-center, -1 = back-center
            const isFront = !isSpinning && !isDragging && idx === safeFrontIdx;

            const liftY = isFront ? -12 : (1 - (depth + 1) / 2) * 7;
            const cardTransform =
              cardCount === 1
                ? `translateY(${liftY}px)`
                : `rotateY(${worldAngle}deg) translateZ(${cylinderRadius}px) translateY(${liftY}px)`;
            const opacity = cardCount === 1 ? 1 : 0.48 + ((depth + 1) / 2) * 0.52;
            const blurPx =
              cardCount === 1
                ? 0
                : depth < 0.24
                ? (0.24 - depth) * 1.9
                : 0;
            const zIndex = Math.round((depth + 1) * 50);

            const companyThemes = COMPANY_GLASS_THEMES[card.company];
            const theme = companyThemes[idx % companyThemes.length];

            return (
              <button
                key={card.id}
                type="button"
                onClick={() => handleSelectCardDirectly(idx)}
                aria-label={`${card.productArea} ${card.level} — ${card.topic}`}
                style={{
                  position: 'absolute',
                  inset: 0,
                  transformStyle: 'preserve-3d',
                  transform: cardTransform,
                  opacity,
                  filter:
                    blurPx > 0.1 ? `blur(${blurPx.toFixed(1)}px)` : 'none',
                  zIndex,
                  transition:
                    isSpinning || isDragging
                      ? 'none'
                      : 'filter 260ms ease, opacity 260ms ease',
                }}
                className={`group rounded-[16px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF] ${
                  isDragging ? 'cursor-grabbing' : 'cursor-pointer'
                }`}
              >
                {/* Clean Architectural Frosted Glass Card */}
                <div
                  className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[16px] lg:rounded-[18px] p-3 sm:p-3.5 lg:p-4 xl:p-4.5 backdrop-blur-md border transition-all duration-300 ${theme.tintClass} ${
                    isFront
                      ? 'border-slate-900/[0.15] ring-1 ring-inset ring-white/90 shadow-[0_22px_40px_-14px_rgba(15,23,42,0.22),0_4px_12px_-2px_rgba(15,23,42,0.08)] dark:border-white/24 dark:ring-0 dark:shadow-[0_26px_48px_-14px_rgba(0,0,0,0.68),0_0_0_1px_rgba(255,255,255,0.06)]'
                      : 'border-slate-900/[0.10] ring-1 ring-inset ring-white/75 shadow-[0_12px_24px_-12px_rgba(15,23,42,0.16),0_2px_6px_-1px_rgba(15,23,42,0.06)] dark:border-white/14 dark:ring-0 dark:shadow-[0_14px_28px_-14px_rgba(0,0,0,0.5)]'
                  }`}
                >
                  {/* Top Product Area + Level Header */}
                  <div className="relative z-10 flex items-center justify-between gap-1">
                    <span className="text-[10px] sm:text-[10.5px] lg:text-xs font-bold tracking-tight text-[#0D0E11] dark:text-white truncate">
                      {card.cardOrgLabel}
                    </span>
                    <span className="font-mono text-[9px] sm:text-[9.5px] lg:text-[11px] font-semibold text-slate-600 dark:text-slate-300 shrink-0">
                      {card.level}
                    </span>
                  </div>

                  {/* Center Bespoke Minimalist Geometric Artwork */}
                  <div className="relative z-10">
                    <div className="dark:hidden">
                      <CardGeometricMotif
                        motif={theme.motif}
                        color={theme.accentLight}
                      />
                    </div>
                    <div className="hidden dark:block">
                      <CardGeometricMotif
                        motif={theme.motif}
                        color={theme.accentDark}
                      />
                    </div>
                  </div>

                  {/* Bottom Editorial Title & Round Subtitle */}
                  <div className="relative z-10">
                    <div className="text-[8px] sm:text-[8.5px] lg:text-[10px] font-medium leading-tight text-slate-600 dark:text-slate-400 truncate">
                      {card.roundType}
                    </div>
                    <div className="mt-1 font-display text-[13px] sm:text-[14px] lg:text-[16.5px] xl:text-[18px] font-bold leading-[1.15] tracking-[-0.02em] text-[#0D0E11] dark:text-white">
                      {card.shortTitle}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Controls Directly Under the Cards: Spin Button + Update Button + Sound Toggle */}
      <div className="mt-1 flex flex-col items-center">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {/* Manual Update / Refresh Daily Questions Button (icon-only on mobile, icon + label on desktop) */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={handleManualUpdateQuestions}
            disabled={isSpinning}
            aria-label="Update questions"
            title="Update questions"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-900/[0.12] dark:border-white/14 bg-white/95 dark:bg-[#171D2E] shadow-[0_3px_10px_-4px_rgba(15,23,42,0.12)] dark:shadow-none p-2.5 sm:px-4 sm:py-2.5 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-slate-900/[0.22] dark:hover:border-white/28 hover:bg-white dark:hover:bg-[#171D2E] hover:text-[#0D0E11] dark:hover:text-white transition-colors disabled:opacity-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF]"
          >
            <RefreshCw
              className={`h-4 w-4 sm:h-3.5 sm:w-3.5 transition-transform duration-500 ${
                isUpdatingDeck ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
            <span className="hidden sm:inline">Update</span>
          </motion.button>

          {/* Primary Signature Coral "Spin" Button Positioned at Card Bottom */}
          <motion.button
            type="button"
            onClick={handleSpinRandom}
            disabled={isSpinning}
            whileHover={isSpinning ? undefined : { scale: 1.04 }}
            whileTap={isSpinning ? undefined : { scale: 0.95 }}
            aria-label="Spin for a random Product Designer interview question"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#E58960] to-[#D16B3E] dark:from-[#EC9E79] dark:to-[#D8794F] ring-1 ring-inset ring-white/25 dark:ring-0 px-8 py-3 text-sm font-semibold text-white shadow-[0_12px_26px_-8px_rgba(209,107,62,0.52)] dark:shadow-[0_14px_34px_-8px_rgba(232,140,98,0.45)] transition-opacity disabled:opacity-75 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DA7D54] focus-visible:ring-offset-3 dark:focus-visible:ring-offset-[#0E1426]"
          >
            <span className="font-display tracking-[-0.01em]">
              {isSpinning ? 'Spinning···' : 'Spin'}
            </span>
          </motion.button>

          {/* Quiet Sound Toggle (icon-only on mobile, icon + label on desktop) */}
          <button
            type="button"
            onClick={() => setSoundEnabled((prev) => !prev)}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-900/[0.12] dark:border-white/14 bg-white/95 dark:bg-[#171D2E] shadow-[0_3px_10px_-4px_rgba(15,23,42,0.12)] dark:shadow-none p-2.5 sm:px-3.5 sm:py-2.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:border-slate-900/[0.22] dark:hover:border-white/28 hover:bg-white dark:hover:bg-[#171D2E] hover:text-[#0D0E11] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF]"
          >
            {soundEnabled ? (
              <>
                <Volume2 className="h-4 w-4 sm:h-3.5 sm:w-3.5 text-[#D16B3E] dark:text-[#EC9E79]" aria-hidden="true" />
                <span className="hidden sm:inline">Sound</span>
              </>
            ) : (
              <>
                <VolumeX className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Muted</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Centered Product Designer Interview Question + Dedicated Practice Timers */}
      <div className="mx-auto mt-8 max-w-2xl lg:max-w-3xl xl:max-w-4xl border-t border-slate-900/[0.08] dark:border-white/10 pt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedQuestion.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="text-center"
          >
            <h2 className="font-display text-xl sm:text-2xl md:text-[1.65rem] font-bold leading-[1.3] tracking-[-0.025em] text-[#0D0E11] dark:text-white text-balance">
              “{selectedQuestion.question}”
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-400 text-balance">
              {selectedQuestion.scenarioContext}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Dedicated Speaking Practice Timer (Centered + Maximizable) */}
        <div className="relative mt-8 rounded-2xl border border-slate-900/[0.09] dark:border-white/10 bg-white/88 dark:bg-[#151B2B]/80 shadow-[0_12px_32px_-18px_rgba(15,23,42,0.14)] dark:shadow-none px-5 py-6 sm:px-7 backdrop-blur-md text-center">
          {/* Top-right Maximize Timer Button */}
          <button
            type="button"
            onClick={() => setIsTimerMaximized(true)}
            aria-label="Maximize timer"
            title="Maximize timer"
            className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-900/[0.08] dark:border-white/12 bg-white/80 dark:bg-[#1B2234]/90 text-slate-500 dark:text-slate-300 hover:border-slate-900/[0.2] dark:hover:border-white/25 hover:text-[#0D0E11] dark:hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF]"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          {/* Centered Speaking Header */}
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
            <Mic className="h-3.5 w-3.5 text-[#D16B3E] dark:text-[#EC9E79]" aria-hidden="true" />
            <span>Speaking Timer</span>
          </div>

          {/* Centered Duration Presets */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-1">
            {SPEAKING_PRESETS.map((preset) => {
              const isSelected = currentDuration === preset.seconds;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => handleSelectPreset(preset.seconds)}
                  className={`rounded-lg px-2.5 py-1.5 font-mono text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF] ${
                    isSelected
                      ? 'bg-[#DA7D54]/14 text-[#C2653E] dark:bg-[#EC9E79]/18 dark:text-[#F0AA89]'
                      : 'text-zinc-500 dark:text-slate-400 hover:bg-zinc-200/60 dark:hover:bg-white/8 hover:text-[#0D0E11] dark:hover:text-white'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          {/* Centered Clock Display & Guidance Cue */}
          <div className="mt-5 flex flex-col items-center">
            <span className="font-clock text-[3.35rem] sm:text-[3.85rem] leading-none font-semibold tracking-[-0.03em] text-[#0D0E11] dark:text-white tabular-nums">
              {formatClock(currentRemaining)}
            </span>
            <span className="mt-2 text-xs font-medium text-zinc-500 dark:text-slate-400">
              Speaking · {timerStatusLabel}
            </span>
            <p className="mt-1.5 max-w-md text-xs text-zinc-500 dark:text-slate-400">
              {activeGuidanceCue}
            </p>
          </div>

          {/* Centered Timer Controls */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={handleToggleTimer}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0D0E11] hover:bg-[#2554FF] dark:bg-white dark:hover:bg-[#7A9AFF] text-white dark:text-[#0D0E11] px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF]"
            >
              {timerRunning ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {currentRemaining === 0 ? 'Restart' : 'Start Speaking'}
                  </span>
                </>
              )}
            </motion.button>

            <button
              type="button"
              onClick={handleResetCurrentTimer}
              aria-label="Reset current timer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-white/14 bg-white dark:bg-[#1B2234] px-3 py-2.5 text-xs font-medium text-zinc-700 dark:text-slate-200 hover:border-zinc-300 dark:hover:border-white/25 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>

          <div className="mt-6 h-[3px] w-full overflow-hidden rounded-full bg-zinc-200/80 dark:bg-white/10">
            <div
              className="h-full rounded-full bg-[#DA7D54] dark:bg-[#EC9E79] transition-transform duration-500 ease-out origin-left"
              style={{ transform: `scaleX(${progressRatio})` }}
            />
          </div>
        </div>

        {/* Centered "Answer This" Reveal Action */}
        <div className="mt-7 flex justify-center">
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => setAnswerRevealed((prev) => !prev)}
            aria-expanded={answerRevealed}
            className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF] ${
              answerRevealed
                ? 'border border-zinc-300 dark:border-white/18 bg-white dark:bg-[#1C2336] text-[#0D0E11] dark:text-white'
                : 'bg-[#0D0E11] text-white hover:bg-[#2554FF] dark:bg-white dark:text-[#0D0E11] dark:hover:bg-[#7A9AFF] dark:hover:text-[#0B0E17]'
            }`}
          >
            {answerRevealed ? (
              <>
                <EyeOff className="h-4 w-4" aria-hidden="true" />
                <span>Hide Ideal Answer</span>
              </>
            ) : (
              <>
                <Eye className="h-4 w-4" aria-hidden="true" />
                <span>Answer This</span>
              </>
            )}
          </motion.button>
        </div>

        {/* Ideal Answer Breakdown */}
        <AnimatePresence initial={false}>
          {answerRevealed && (
            <motion.div
              key={`answer-${selectedQuestion.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 border-t border-zinc-200/80 dark:border-white/10 pt-7 text-left"
            >
              <div className="text-xs font-semibold text-[#2554FF] dark:text-[#86A4FF]">
                Ideal Answer · {selectedQuestion.productArea} ({selectedQuestion.level}) Core Thesis
              </div>
              <p className="mt-2.5 text-base font-medium leading-relaxed text-[#0D0E11] dark:text-slate-100">
                {selectedQuestion.idealAnswer.thesis}
              </p>

              <ol className="mt-6 space-y-5 border-t border-zinc-200/70 dark:border-white/8 pt-6">
                {selectedQuestion.idealAnswer.points.map((point, idx) => (
                  <li
                    key={point.heading}
                    className="grid grid-cols-[26px_1fr] gap-3 items-baseline"
                  >
                    <span className="font-mono text-xs font-medium text-zinc-400 dark:text-slate-500 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <div>
                      <h3 className="text-sm sm:text-[15px] font-semibold text-[#0D0E11] dark:text-white">
                        {point.heading}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-slate-300">
                        {point.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-6 grid grid-cols-1 gap-6 border-t border-zinc-200/70 dark:border-white/8 pt-6 sm:grid-cols-2">
                <div>
                  <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    What Separates Top 1% Candidates
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-slate-300">
                    {selectedQuestion.idealAnswer.topCandidateSignal}
                  </p>
                </div>
                <div>
                  <div className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                    Common Trap to Avoid
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-slate-300">
                    {selectedQuestion.idealAnswer.commonTrap}
                  </p>
                </div>
              </div>

              {relatedLaws.length > 0 && (
                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-zinc-200/70 dark:border-white/8 pt-6 text-xs">
                  <span className="text-zinc-500 dark:text-slate-400">
                    Connected UX Principles:
                  </span>
                  {relatedLaws.map((law, index) => (
                    <React.Fragment key={law.id}>
                      {index > 0 && (
                        <span
                          aria-hidden="true"
                          className="text-zinc-300 dark:text-slate-600"
                        >
                          ·
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => onOpenLaw(law.id)}
                        className="inline-flex items-center gap-1 font-medium text-[#2554FF] dark:text-[#86A4FF] hover:underline underline-offset-4 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF] rounded"
                      >
                        <span>{law.name}</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </React.Fragment>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Maximized Full-Screen Focus Timer Overlay */}
      <AnimatePresence>
        {isTimerMaximized && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Maximized practice timer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F4F7FF]/95 dark:bg-[#0B1020]/95 backdrop-blur-xl px-4 py-8 sm:px-8"
          >
            <button
              type="button"
              onClick={() => setIsTimerMaximized(false)}
              aria-label="Minimize timer"
              className="fixed top-5 right-5 inline-flex items-center gap-1.5 rounded-full border border-slate-900/[0.12] dark:border-white/14 bg-white/95 dark:bg-[#171D2E] shadow-[0_3px_10px_-4px_rgba(15,23,42,0.12)] dark:shadow-none px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-slate-900/[0.22] dark:hover:border-white/28 hover:text-[#0D0E11] dark:hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF]"
            >
              <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Minimize</span>
            </button>

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 6 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-2xl text-center"
            >
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {selectedQuestion.productArea} · {selectedQuestion.level} ·{' '}
                {selectedQuestion.roundType}
              </div>
              <p className="mx-auto mt-2 max-w-xl font-display text-lg sm:text-xl font-semibold leading-snug tracking-[-0.02em] text-[#0D0E11] dark:text-white text-balance">
                “{selectedQuestion.question}”
              </p>

              {/* Speaking Label */}
              <div className="mt-8 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
                <Mic className="h-3.5 w-3.5 text-[#D16B3E] dark:text-[#EC9E79]" aria-hidden="true" />
                <span>Speaking Timer</span>
              </div>

              {/* Presets */}
              <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
                {SPEAKING_PRESETS.map((preset) => {
                  const isSelected = currentDuration === preset.seconds;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => handleSelectPreset(preset.seconds)}
                      className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF] ${
                        isSelected
                          ? 'bg-[#DA7D54]/14 text-[#C2653E] dark:bg-[#EC9E79]/18 dark:text-[#F0AA89]'
                          : 'text-slate-500 dark:text-slate-400 hover:bg-slate-200/60 dark:hover:bg-white/8 hover:text-[#0D0E11] dark:hover:text-white'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>

              {/* Centerpiece Giant Clock */}
              <div className="mt-8 flex flex-col items-center">
                <span className="font-clock text-7xl sm:text-8xl md:text-[7rem] leading-none font-semibold tracking-[-0.035em] text-[#0D0E11] dark:text-white tabular-nums">
                  {formatClock(currentRemaining)}
                </span>
                <span className="mt-4 text-sm font-medium text-slate-500 dark:text-slate-400">
                  Speaking · {timerStatusLabel}
                </span>
                <p className="mt-2 max-w-md text-sm text-slate-600 dark:text-slate-300">
                  {activeGuidanceCue}
                </p>
              </div>

              {/* Progress Bar */}
              <div className="mx-auto mt-8 h-1 w-full max-w-md overflow-hidden rounded-full bg-slate-900/10 dark:bg-white/12">
                <div
                  className="h-full rounded-full bg-[#DA7D54] dark:bg-[#EC9E79] transition-transform duration-500 ease-out origin-left"
                  style={{ transform: `scaleX(${progressRatio})` }}
                />
              </div>

              {/* Centered Action Controls */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={handleToggleTimer}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0D0E11] hover:bg-[#2554FF] dark:bg-white dark:hover:bg-[#7A9AFF] text-white dark:text-[#0D0E11] px-6 py-3 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF]"
                >
                  {timerRunning ? (
                    <>
                      <Pause className="h-4 w-4" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {currentRemaining === 0 ? 'Restart' : 'Start Speaking'}
                      </span>
                    </>
                  )}
                </motion.button>

                <button
                  type="button"
                  onClick={handleResetCurrentTimer}
                  aria-label="Reset current timer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-900/[0.12] dark:border-white/14 bg-white dark:bg-[#1B2234] px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-slate-900/[0.22] dark:hover:border-white/25 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF]"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
