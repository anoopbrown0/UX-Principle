import React, { useEffect, useState } from 'react';
import { motion, type PanInfo } from 'motion/react';
import { ExternalLink, Instagram } from 'lucide-react';

export type CameoId = 'norman' | 'anoop';

interface HeroCameoDeckProps {
  onOpenNorman: () => void;
  onOpenFounder: () => void;
}

export function HeroCameoDeck({
  onOpenNorman,
  onOpenFounder,
}: HeroCameoDeckProps) {
  const [activeCard, setActiveCard] = useState<CameoId>('norman');
  const [normanImgFailed, setNormanImgFailed] = useState(false);
  const [anoopImgFailed, setAnoopImgFailed] = useState(false);
  const [wasDragged, setWasDragged] = useState(false);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveCard((prev) => (prev === 'norman' ? 'anoop' : 'norman'));
    }, 60_000);

    return () => window.clearInterval(intervalId);
  }, [activeCard]);

  const toggleCard = () => {
    setActiveCard((prev) => (prev === 'norman' ? 'anoop' : 'norman'));
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (Math.abs(info.offset.x) > 36 || Math.abs(info.velocity.x) > 260) {
      toggleCard();
    }
    window.setTimeout(() => setWasDragged(false), 60);
  };

  const renderCardContent = (id: CameoId, isFront: boolean) => {
    if (id === 'norman') {
      return (
        <div
          onClick={() => {
            if (wasDragged) return;
            if (isFront) {
              onOpenNorman();
            } else {
              setActiveCard('norman');
            }
          }}
          role="button"
          tabIndex={0}
          aria-label={
            isFront
              ? 'Open Don Norman biography and UI/UX books'
              : 'Swap to Don Norman card'
          }
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              if (isFront) onOpenNorman();
              else setActiveCard('norman');
            }
          }}
          className={`group flex w-full items-center gap-3.5 rounded-2xl border p-2.5 pr-4 text-left backdrop-blur-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF] ${
            isFront
              ? 'border-zinc-200/90 dark:border-white/14 bg-white/92 dark:bg-[#171C29]/95 shadow-[0_10px_28px_-12px_rgba(13,14,17,0.16)] dark:shadow-[0_16px_34px_-14px_rgba(0,0,0,0.65)] hover:border-[#2554FF]/45 dark:hover:border-[#6386FF]/50 cursor-pointer'
              : 'border-zinc-200/70 dark:border-white/10 bg-white/75 dark:bg-[#141926]/85 shadow-[0_6px_18px_-10px_rgba(13,14,17,0.1)] dark:shadow-[0_10px_24px_-14px_rgba(0,0,0,0.5)] cursor-pointer'
          }`}
        >
          <div className="relative h-16 w-16 sm:h-[72px] sm:w-[72px] shrink-0 overflow-hidden rounded-xl border border-black/5 dark:border-white/10 bg-gradient-to-br from-[#DCE4FF] to-[#F6F1E7] dark:from-[#1D2847] dark:to-[#181D2B] transition-transform duration-300 ease-out group-hover:-rotate-2 group-hover:scale-[1.04]">
            {normanImgFailed ? (
              <div className="flex h-full w-full items-center justify-center font-display text-lg font-bold text-[#2554FF] dark:text-[#7A9AFF]">
                DN
              </div>
            ) : (
              <img
                src="/src/assets/images/don_norman_playful_1796813809761.jpg"
                alt="Playful editorial portrait of Don Norman holding a minimalist teapot"
                referrerPolicy="no-referrer"
                draggable={false}
                onError={() => setNormanImgFailed(true)}
                className="h-full w-full object-cover select-none"
              />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <div className="font-display text-sm font-bold text-[#0D0E11] dark:text-white group-hover:text-[#2554FF] dark:group-hover:text-[#86A4FF] transition-colors truncate">
                Don Norman
              </div>
              <span className="font-mono text-[9.5px] font-medium uppercase tracking-wide text-zinc-400 dark:text-slate-500 shrink-0">
                Pioneer
              </span>
            </div>
            <div className="mt-0.5 text-xs text-zinc-500 dark:text-slate-400 leading-snug line-clamp-2">
              “Good design is actually a lot harder to notice.”
            </div>
            <div className="mt-1 font-mono text-[10px] font-medium text-[#2554FF] dark:text-[#86A4FF]">
              Bio & UI/UX Books →
            </div>
          </div>
        </div>
      );
    }

    return (
      <div
        onClick={() => {
          if (wasDragged) return;
          if (isFront) {
            onOpenFounder();
          } else {
            setActiveCard('anoop');
          }
        }}
        role="button"
        tabIndex={0}
        aria-label={
          isFront
            ? 'Open Anoop Brown founder profile'
            : 'Swap to Anoop Brown founder card'
        }
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (isFront) onOpenFounder();
            else setActiveCard('anoop');
          }
        }}
        className={`group flex w-full items-center gap-3.5 rounded-2xl border p-2.5 pr-4 text-left backdrop-blur-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2554FF] ${
          isFront
            ? 'border-zinc-200/90 dark:border-white/14 bg-white/92 dark:bg-[#171C29]/95 shadow-[0_10px_28px_-12px_rgba(13,14,17,0.16)] dark:shadow-[0_16px_34px_-14px_rgba(0,0,0,0.65)] hover:border-[#2554FF]/45 dark:hover:border-[#6386FF]/50 cursor-pointer'
            : 'border-zinc-200/70 dark:border-white/10 bg-white/75 dark:bg-[#141926]/85 shadow-[0_6px_18px_-10px_rgba(13,14,17,0.1)] dark:shadow-[0_10px_24px_-14px_rgba(0,0,0,0.5)] cursor-pointer'
        }`}
      >
        <div className="relative h-16 w-16 sm:h-[72px] sm:w-[72px] shrink-0 overflow-hidden rounded-xl border border-black/5 dark:border-white/10 bg-gradient-to-br from-[#DCE4FF] to-[#F6F1E7] dark:from-[#1D2847] dark:to-[#181D2B] transition-transform duration-300 ease-out group-hover:-rotate-2 group-hover:scale-[1.04]">
          {anoopImgFailed ? (
            <div className="flex h-full w-full items-center justify-center font-display text-lg font-bold text-[#2554FF] dark:text-[#7A9AFF]">
              AB
            </div>
          ) : (
            <img
              src="/src/assets/images/anoop_brown_founder_1796993988758.jpg"
              alt="Editorial portrait of founder Anoop Brown holding a wireframe tablet"
              referrerPolicy="no-referrer"
              draggable={false}
              onError={() => setAnoopImgFailed(true)}
              className="h-full w-full object-cover select-none"
            />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <div className="font-display text-sm font-bold text-[#0D0E11] dark:text-white group-hover:text-[#2554FF] dark:group-hover:text-[#86A4FF] transition-colors truncate">
              Anoop Brown
            </div>
            <span className="font-mono text-[9.5px] font-medium uppercase tracking-wide text-[#0E7C61] dark:text-[#34D399] shrink-0">
              Founder
            </span>
          </div>
          <div className="mt-0.5 text-xs text-zinc-500 dark:text-slate-400 leading-snug">
            Working Senior UI/UX Designer
          </div>
          <div className="mt-1.5 flex items-center justify-between gap-2">
            <a
              href="https://www.instagram.com/anoopbrown/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 font-mono text-[10.5px] font-semibold text-[#2554FF] dark:text-[#86A4FF] hover:underline whitespace-nowrap"
            >
              <Instagram className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>@anoopbrown</span>
              <ExternalLink className="h-2.5 w-2.5 opacity-70" aria-hidden="true" />
            </a>
            <span className="font-mono text-[10px] text-zinc-400 dark:text-slate-500 whitespace-nowrap">
              Details →
            </span>
          </div>
        </div>
      </div>
    );
  };

  const cardOrder: CameoId[] =
    activeCard === 'norman' ? ['anoop', 'norman'] : ['norman', 'anoop'];

  return (
    <div className="flex flex-col items-start md:items-end self-start md:self-center shrink-0">
      {/* Swappable 2-Card Editorial Deck (swipe left/right, click back card, or click swap) */}
      <div className="relative h-[94px] sm:h-[96px] w-[286px] sm:w-[304px] pr-3.5">
        {cardOrder.map((id) => {
          const isFront = id === activeCard;
          return (
            <motion.div
              key={id}
              drag={isFront ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.45}
              onDragStart={() => setWasDragged(true)}
              onDragEnd={isFront ? handleDragEnd : undefined}
              initial={false}
              animate={{
                x: isFront ? 0 : 14,
                y: isFront ? 0 : 5,
                scale: isFront ? 1 : 0.955,
                rotate: isFront ? 0 : 1.8,
                opacity: isFront ? 1 : 0.72,
              }}
              transition={{
                type: 'spring',
                stiffness: 380,
                damping: 30,
              }}
              style={{ zIndex: isFront ? 20 : 10 }}
              className={`absolute inset-y-0 left-0 right-3.5 ${
                isFront ? 'touch-pan-y' : ''
              }`}
            >
              {renderCardContent(id, isFront)}
            </motion.div>
          );
        })}
      </div>

      {/* Subtle Name Switcher (also supports drag-swipe or clicking the peeking card) */}
      <div className="mt-2.5 flex w-[286px] sm:w-[304px] items-center justify-start md:justify-end pr-3.5">
        <div
          className="flex items-center gap-1.5"
          role="tablist"
          aria-label="Switch featured profile card"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCard === 'norman'}
            onClick={() => setActiveCard('norman')}
            className={`rounded-full px-2 py-0.5 text-[11px] font-medium transition-colors ${
              activeCard === 'norman'
                ? 'bg-[#0D0E11] text-white dark:bg-white dark:text-[#0D0E11]'
                : 'text-zinc-500 dark:text-slate-400 hover:text-[#0D0E11] dark:hover:text-white'
            }`}
          >
            Don Norman
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeCard === 'anoop'}
            onClick={() => setActiveCard('anoop')}
            className={`rounded-full px-2 py-0.5 text-[11px] font-medium transition-colors ${
              activeCard === 'anoop'
                ? 'bg-[#0D0E11] text-white dark:bg-white dark:text-[#0D0E11]'
                : 'text-zinc-500 dark:text-slate-400 hover:text-[#0D0E11] dark:hover:text-white'
            }`}
          >
            Anoop Brown
          </button>
        </div>
      </div>
    </div>
  );
}
