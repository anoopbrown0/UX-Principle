import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Search,
  Mic,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  ShoppingBag,
  Check,
  MapPin,
  CreditCard,
  FileText,
  Folder,
  Heart,
  Star,
  Bookmark,
  ChevronRight,
} from 'lucide-react';
import type { ShowcaseSize } from './BrowserFrame';

export interface DemoProps {
  mode: 'good' | 'bad';
  size?: ShowcaseSize;
}

// 01. Hick's Law — Google Search
export function HicksDemo({ mode, size = 'compact' }: DemoProps) {
  const [query, setQuery] = useState('');
  const compact = size === 'compact';

  const clutterLinks = [
    'News', 'Stocks', 'Weather', 'Sports', 'Horoscope', 'Movies',
    'Auctions', 'Recipes', 'Maps', 'Travel', 'Jobs', 'Forums',
  ];

  if (mode === 'bad') {
    return (
      <div className="space-y-2 text-[11px]">
        <div className="flex flex-wrap gap-1 border-b border-zinc-200 pb-2">
          {clutterLinks.map((item) => (
            <span
              key={item}
              className="rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 text-[10px] text-zinc-600"
            >
              {item}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="col-span-2 space-y-1.5">
            <div className="flex gap-1">
              <input
                type="text"
                readOnly={compact}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search web portal..."
                className="w-full rounded border border-zinc-300 px-2 py-1 text-[11px]"
              />
              <button type="button" className="rounded bg-amber-600 px-2 text-[10px] font-semibold text-white">
                GO!
              </button>
            </div>
            <div className="grid grid-cols-2 gap-1 text-[10px] text-zinc-600">
              <div className="rounded border border-zinc-200 bg-zinc-50 p-1.5">Breaking News (18)</div>
              <div className="rounded border border-zinc-200 bg-zinc-50 p-1.5">Dow +0.42% Live</div>
              <div className="rounded border border-zinc-200 bg-zinc-50 p-1.5">Vote: Daily Poll</div>
              <div className="rounded border border-zinc-200 bg-zinc-50 p-1.5">Flash Deals 40% Off</div>
            </div>
          </div>
          <div className="rounded border border-zinc-200 bg-zinc-50 p-1.5 text-[10px] text-zinc-500 space-y-1">
            <div className="font-semibold text-zinc-800">More (9)</div>
            <div>Webmail (42)</div>
            <div>Classifieds</div>
            <div>Local TV</div>
            <div>Directory</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col items-center justify-center text-center">
      <div
        className={`font-display font-bold tracking-tight select-none ${
          compact ? 'text-2xl mb-3' : 'text-4xl mb-6'
        }`}
      >
        <span className="text-[#4285F4]">G</span>
        <span className="text-[#EA4335]">o</span>
        <span className="text-[#FBBC05]">o</span>
        <span className="text-[#4285F4]">g</span>
        <span className="text-[#34A853]">l</span>
        <span className="text-[#EA4335]">e</span>
      </div>

      <div className={`w-full ${compact ? 'max-w-[240px]' : 'max-w-md'}`}>
        <div className="flex items-center gap-2.5 rounded-full border border-zinc-200 bg-white px-4 py-2.5 shadow-[0_3px_14px_-4px_rgba(0,0,0,0.12)] focus-within:border-[#4285F4] focus-within:ring-2 focus-within:ring-[#4285F4]/15 transition-all">
          <Search className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            readOnly={compact}
            placeholder="Search anything..."
            aria-label="Google Search"
            className="w-full bg-transparent text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
          />
          <Mic className="h-3.5 w-3.5 text-[#4285F4] shrink-0" />
        </div>

        {!compact && (
          <div className="mt-4 flex items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setQuery(query || 'UX Principle')}
              className="rounded-md bg-[#F8F9FA] border border-transparent hover:border-zinc-200 px-3.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors"
            >
              Google Search
            </button>
            <button
              type="button"
              onClick={() => setQuery('Minimalist design')}
              className="rounded-md bg-[#F8F9FA] border border-transparent hover:border-zinc-200 px-3.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors"
            >
              I’m Feeling Lucky
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// 02. Fitts's Law — Spotify Web Player (Dark Native)
export function FittsDemo({ mode, size = 'compact' }: DemoProps) {
  const [playing, setPlaying] = useState(true);
  const compact = size === 'compact';

  if (mode === 'bad') {
    return (
      <div className="flex h-full flex-col justify-between">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-md bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-rose-500 shrink-0" />
          <div>
            <div className="text-xs font-semibold text-white">Midnight City</div>
            <div className="text-[11px] text-zinc-400">M83 · Electronic</div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-3">
          <span className="font-mono text-[10px] text-zinc-500 tabular-nums">1:24 / 4:03</span>
          <div className="flex items-center gap-0.5">
            <button type="button" className="p-0.5 text-zinc-400 hover:text-white" aria-label="Previous">
              <SkipBack className="h-3 w-3" />
            </button>
            <button
              type="button"
              onClick={() => setPlaying(!playing)}
              aria-label={playing ? 'Pause' : 'Play'}
              className="rounded border border-white/20 px-1 py-0.5 text-white hover:bg-white/10"
            >
              {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            </button>
            <button type="button" className="p-0.5 text-zinc-400 hover:text-white" aria-label="Next">
              <SkipForward className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`${compact ? 'h-11 w-11' : 'h-14 w-14'} rounded-lg bg-gradient-to-br from-[#FF5E7E] via-[#6D28D9] to-[#0EA5E9] shadow-md shrink-0 flex items-end justify-center pb-1.5 gap-0.5`}
          >
            {[0.6, 1, 0.45].map((h, i) => (
              <motion.span
                key={i}
                animate={playing ? { scaleY: [h, 1, 0.35, h] } : { scaleY: 0.3 }}
                transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.2 }}
                style={{ originY: 1 }}
                className="h-3.5 w-1 rounded-full bg-white/90"
              />
            ))}
          </div>
          <div className="min-w-0">
            <div className={`${compact ? 'text-xs' : 'text-sm'} font-semibold text-white truncate`}>
              Midnight City
            </div>
            <div className="text-[11px] text-zinc-400 truncate">M83 · Hurry Up, We’re Dreaming</div>
          </div>
        </div>
        <Heart className="h-4 w-4 text-[#1DB954] fill-[#1DB954] shrink-0" />
      </div>

      <div className={compact ? 'mt-3' : 'mt-6'}>
        <div className="h-1 w-full rounded-full bg-white/15 overflow-hidden">
          <motion.div
            animate={{ width: playing ? '64%' : '42%' }}
            transition={{ duration: 0.4 }}
            className="h-full rounded-full bg-[#1DB954]"
          />
        </div>
        <div className={`flex items-center justify-center gap-6 ${compact ? 'mt-3.5' : 'mt-5'}`}>
          <button
            type="button"
            aria-label="Previous"
            className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-400 hover:bg-white/10 hover:text-white transition-colors"
          >
            <SkipBack className="h-4 w-4" />
          </button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => setPlaying(!playing)}
            aria-label={playing ? 'Pause' : 'Play'}
            className={`flex items-center justify-center rounded-full bg-[#1DB954] text-[#0D0E11] shadow-[0_8px_22px_-4px_rgba(29,185,84,0.55)] transition-colors ${
              compact ? 'h-11 w-11' : 'h-14 w-14'
            }`}
          >
            {playing ? <Pause className="h-5 w-5 fill-current" /> : <Play className="h-5 w-5 fill-current ml-0.5" />}
          </motion.button>
          <button
            type="button"
            aria-label="Next"
            className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-400 hover:bg-white/10 hover:text-white transition-colors"
          >
            <SkipForward className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

// 03. Jakob's Law — Shopify Storefront
export function JakobsDemo({ mode, size = 'compact' }: DemoProps) {
  const [bagCount, setBagCount] = useState(1);
  const compact = size === 'compact';

  const ToteGraphic = () => (
    <svg viewBox="0 0 80 84" className={compact ? 'h-14 w-14' : 'h-20 w-20'} fill="none" aria-hidden="true">
      <path d="M27 26V18C27 11.5 32.5 7 40 7C47.5 7 53 11.5 53 18V26" stroke="#18181B" strokeWidth="3" strokeLinecap="round" />
      <rect x="14" y="24" width="52" height="50" rx="8" fill="#E7E2D8" stroke="#18181B" strokeWidth="2.2" />
      <line x1="15" y1="40" x2="65" y2="40" stroke="#18181B" strokeOpacity="0.14" strokeWidth="1.5" />
    </svg>
  );

  if (mode === 'bad') {
    return (
      <div className="flex h-full flex-col justify-between text-xs">
        <div className="grid grid-cols-2 gap-3 items-center">
          <div className="space-y-1.5">
            <div className="font-semibold text-zinc-900">Canvas Weekender</div>
            <div className="font-mono text-zinc-500">$64.00</div>
            <button
              type="button"
              onClick={() => setBagCount((c) => c + 1)}
              className="rounded border border-zinc-300 px-2.5 py-1 text-[11px] hover:bg-zinc-100"
            >
              Put in Basket
            </button>
          </div>
          <div className="h-24 rounded-xl bg-[#F4F3EF] flex items-center justify-center">
            <ToteGraphic />
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-zinc-200 pt-2 text-[11px]">
          <span className="flex items-center gap-1 font-medium text-amber-700">
            <ShoppingBag className="h-3.5 w-3.5" /> Basket ({bagCount})
          </span>
          <span className="font-display font-bold tracking-tight text-zinc-900">ATELIER NORD</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between text-xs">
      <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
        <span className="font-display font-bold tracking-tight text-zinc-900">Atelier Nord</span>
        <div className="flex items-center gap-3 text-[11px] text-zinc-500">
          <span>Bags</span>
          <span>Travel</span>
          <span className="flex items-center gap-1 font-semibold text-zinc-900 tabular-nums">
            <ShoppingBag className="h-3.5 w-3.5 text-[#2554FF]" /> {bagCount}
          </span>
        </div>
      </div>

      <div className={`grid grid-cols-2 gap-3.5 items-center ${compact ? 'mt-2.5' : 'mt-5'}`}>
        <div
          className={`${compact ? 'h-24' : 'h-36'} rounded-xl bg-gradient-to-br from-[#F7F5F0] to-[#EAE6DC] flex items-center justify-center`}
        >
          <ToteGraphic />
        </div>
        <div className="space-y-1.5">
          <div className="text-[10px] font-mono text-zinc-400">ORGANIC COTTON</div>
          <div className="font-display font-semibold text-sm text-zinc-900">Canvas Weekender</div>
          <div className="font-mono text-xs font-medium text-zinc-700 tabular-nums">$64.00</div>
          <motion.button
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={() => setBagCount((c) => c + 1)}
            className="mt-1.5 w-full rounded-lg bg-[#0D0E11] px-3 py-2 text-[11px] font-medium text-white hover:bg-[#2554FF] transition-colors"
          >
            Add to Cart
          </motion.button>
        </div>
      </div>
    </div>
  );
}

// 04. Doherty Threshold — Linear (Dark Native)
export function DohertyDemo({ mode, size = 'compact' }: DemoProps) {
  const [doneIds, setDoneIds] = useState<string[]>(['LIN-42']);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [lastLatency, setLastLatency] = useState<string>('32ms');
  const compact = size === 'compact';

  const tasks = [
    { id: 'LIN-42', title: 'Instant keyboard command bar', tag: 'UI' },
    { id: 'LIN-43', title: 'Optimistic sync engine', tag: 'Core' },
    { id: 'LIN-44', title: 'Zero-jank list transitions', tag: 'Motion' },
  ];

  const toggleTask = (id: string) => {
    if (compact) return;
    if (mode === 'bad') {
      setLoadingId(id);
      setLastLatency('Waiting...');
      setTimeout(() => {
        setDoneIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
        setLoadingId(null);
        setLastLatency('1,200ms');
      }, 1200);
    } else {
      setDoneIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
      setLastLatency('28ms');
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between text-[11px] pb-1.5 border-b border-white/10">
        <span className="font-medium text-zinc-100">Active Cycle · Q2</span>
        <span className="font-mono tabular-nums text-zinc-400">
          Latency:{' '}
          <strong className={mode === 'bad' ? 'text-amber-400' : 'text-[#6C8CFF]'}>
            {mode === 'bad' && lastLatency === '32ms' ? '1,200ms' : lastLatency}
          </strong>
        </span>
      </div>
      <div className="space-y-1.5">
        {tasks.slice(0, compact ? 2 : 3).map((t) => {
          const isDone = doneIds.includes(t.id);
          const isLoading = loadingId === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => toggleTask(t.id)}
              className="flex w-full items-center justify-between rounded-lg border border-white/8 bg-[#181A22] px-3 py-2 text-left hover:border-white/18 transition-colors"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    isDone
                      ? 'border-[#5E6AD2] bg-[#5E6AD2] text-white'
                      : 'border-zinc-600 bg-transparent'
                  }`}
                >
                  {isDone && <Check className="h-2.5 w-2.5" />}
                </span>
                <span className={`text-xs truncate ${isDone ? 'text-zinc-500 line-through' : 'text-zinc-100'}`}>
                  {t.title}
                </span>
              </div>
              <span className="font-mono text-[10px] text-zinc-500 ml-2 shrink-0">
                {isLoading ? 'Syncing...' : t.id}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// 05. Tesler's Law — Uber Ride Booking
export function TeslersDemo({ mode, size = 'compact' }: DemoProps) {
  const [destination, setDestination] = useState('SFO International');
  const compact = size === 'compact';

  if (mode === 'bad') {
    return (
      <div className="space-y-2 text-[11px]">
        <div className="font-semibold text-zinc-900">Manual Dispatch Tariff Form</div>
        <div className="grid grid-cols-2 gap-1.5">
          <input readOnly value="412 Market St" className="rounded border border-zinc-300 px-2 py-1 text-zinc-600" />
          <input readOnly value="Zone 4B / 94105" className="rounded border border-zinc-300 px-2 py-1 text-zinc-600" />
          <input readOnly value="Est. 12.4 miles" className="rounded border border-zinc-300 px-2 py-1 text-zinc-600" />
          <input readOnly value="Rate Code: STD-2" className="rounded border border-zinc-300 px-2 py-1 text-zinc-600" />
        </div>
        <button type="button" className="w-full rounded bg-zinc-900 py-1.5 text-white font-medium">
          Submit Manual Dispatch
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      {/* Stylized minimalist geometric map strip */}
      <div
        className={`relative overflow-hidden rounded-xl bg-[#EFF3F8] border border-zinc-200/70 ${
          compact ? 'h-16' : 'h-24'
        }`}
      >
        <svg viewBox="0 0 320 90" className="h-full w-full" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 30H320M0 65H320M70 0V90M180 0V90M260 0V90" stroke="#FFFFFF" strokeWidth="6" />
          <path d="M70 65 Q125 65 180 30 T260 28" stroke="#0D0E11" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <circle cx="70" cy="65" r="5" fill="#0D0E11" />
          <rect x="255" y="23" width="10" height="10" rx="2" fill="#2554FF" />
        </svg>
        <div className="absolute right-2.5 bottom-2 rounded-md bg-white/95 px-2 py-0.5 font-mono text-[10px] font-semibold text-zinc-900 shadow-xs">
          18 min · $24.50
        </div>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white p-2.5 space-y-1.5">
        <div className="flex items-center justify-between text-[11px] text-zinc-500">
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3 w-3 text-[#2554FF]" /> Pickup auto-located
          </span>
          <span className="font-mono text-[10px] text-zinc-400">UberX</span>
        </div>
        <input
          type="text"
          readOnly={compact}
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          aria-label="Where to"
          className="w-full rounded-lg bg-[#F6F6F4] px-2.5 py-1.5 text-xs font-medium text-zinc-900 focus:bg-white focus:ring-2 focus:ring-[#2554FF]/20 focus:outline-none"
        />
      </div>
    </div>
  );
}

// 06. Postel's Law — Stripe Checkout
export function PostelsDemo({ mode, size = 'compact' }: DemoProps) {
  const [rawInput, setRawInput] = useState('4242-4242 4242');
  const compact = size === 'compact';

  const cleanedDigits = rawInput.replace(/\D/g, '').slice(0, 16);
  const formatted = cleanedDigits.replace(/(.{4})/g, '$1 ').trim();
  const hasSymbols = /[^0-9]/.test(rawInput);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="font-display font-bold text-sm tracking-tight text-[#635BFF]">stripe</span>
        <span className="font-mono text-[11px] text-zinc-500 tabular-nums">$29.00 / mo</span>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-medium text-zinc-700">Card number</span>
          <span className="font-mono text-[10px] font-semibold text-[#635BFF]">
            {mode === 'good' && cleanedDigits.startsWith('4') ? 'VISA' : 'CARD'}
          </span>
        </div>

        <div
          className={`flex items-center gap-2 rounded-lg border px-3 py-2 transition-all ${
            mode === 'bad' && hasSymbols
              ? 'border-red-400 bg-red-50/50'
              : 'border-zinc-200 bg-white shadow-xs focus-within:border-[#635BFF] focus-within:ring-2 focus-within:ring-[#635BFF]/15'
          }`}
        >
          <CreditCard className="h-4 w-4 text-zinc-400 shrink-0" />
          <input
            type="text"
            readOnly={compact}
            value={mode === 'good' ? formatted : rawInput}
            onChange={(e) => setRawInput(e.target.value)}
            aria-label="Stripe card number"
            className="w-full bg-transparent font-mono text-xs text-zinc-900 focus:outline-none tabular-nums"
          />
          {mode === 'good' && <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" />}
        </div>

        {mode === 'bad' && hasSymbols ? (
          <p className="text-[11px] font-medium text-red-600">
            Error: Invalid characters “-” or spaces. Type 16 raw digits only.
          </p>
        ) : (
          <p className="text-[11px] text-zinc-500">
            Forgiving parser auto-formatted to <span className="font-mono text-zinc-800">{formatted || '4242 4242'}</span>
          </p>
        )}
      </div>

      {!compact && (
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setRawInput('4242-4242 4242-4242')}
            className="rounded-md border border-zinc-200 bg-[#F7F7F5] px-2.5 py-1 text-[11px] text-zinc-700 hover:bg-zinc-100"
          >
            Paste with dashes
          </button>
          <button
            type="button"
            onClick={() => setRawInput('4242424242424242')}
            className="rounded-md border border-zinc-200 bg-[#F7F7F5] px-2.5 py-1 text-[11px] text-zinc-700 hover:bg-zinc-100"
          >
            Paste plain digits
          </button>
        </div>
      )}
    </div>
  );
}

// 07. Law of Proximity — Airbnb Listings
export function ProximityDemo({ mode, size = 'compact' }: DemoProps) {
  const compact = size === 'compact';
  const stays = [
    {
      name: 'Kyoto Cedar Loft',
      price: '$148 night',
      rating: '4.97',
      gradient: 'from-[#E6D5C3] via-[#D2B49C] to-[#9E7B64]',
    },
    {
      name: 'Oslo Fjord House',
      price: '$194 night',
      rating: '4.94',
      gradient: 'from-[#CBD8E4] via-[#8EA6BD] to-[#4A6278]',
    },
  ];

  if (mode === 'bad') {
    return (
      <div className="grid grid-cols-2 gap-2">
        {stays.map((stay) => (
          <div key={stay.name} className="flex flex-col justify-between gap-4">
            <div className={`h-16 rounded-xl bg-gradient-to-br ${stay.gradient}`} />
            <div className="text-xs font-medium text-zinc-900">{stay.name}</div>
            <div className="font-mono text-[11px] text-zinc-500">{stay.price}</div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={`grid grid-cols-2 ${compact ? 'gap-4' : 'gap-6'}`}>
      {stays.map((stay) => (
        <div key={stay.name}>
          <div
            className={`${compact ? 'h-22' : 'h-32'} rounded-xl bg-gradient-to-br ${stay.gradient} relative overflow-hidden p-2.5 flex items-start justify-end`}
          >
            <Heart className="h-3.5 w-3.5 text-white/90 drop-shadow-xs" />
          </div>
          <div className="mt-2 space-y-0.5">
            <div className="flex items-center justify-between gap-1">
              <span className="text-xs font-semibold text-zinc-900 truncate">{stay.name}</span>
              <span className="flex items-center gap-0.5 text-[10px] font-medium text-zinc-800 shrink-0 tabular-nums">
                <Star className="h-2.5 w-2.5 fill-zinc-900 text-zinc-900" />
                {stay.rating}
              </span>
            </div>
            <div className="font-mono text-[11px] text-zinc-500 tabular-nums">{stay.price}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

// 08. Law of Similarity — Notion Workspace
export function SimilarityDemo({ mode, size = 'compact' }: DemoProps) {
  const [selected, setSelected] = useState('Design Principles');
  const compact = size === 'compact';
  const pages = ['Design Principles', 'User Interviews', 'Launch Roadmap'];

  if (mode === 'bad') {
    return (
      <div className="space-y-2.5 text-xs">
        <div className="text-[10px] font-mono text-zinc-400">WORKSPACE</div>
        <button type="button" className="block text-[#2554FF] underline font-display text-sm">
          Design Principles
        </button>
        <div className="inline-block rounded bg-zinc-900 px-2 py-1 text-white text-[11px]">
          User Interviews (Static Text)
        </div>
        <button type="button" className="block rounded-full border border-zinc-400 px-3 py-0.5 text-zinc-700 text-[11px]">
          Launch Roadmap
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-12 gap-3 h-full items-stretch">
      <div className="col-span-7 rounded-lg bg-[#F7F6F3] p-2 space-y-1">
        <div className="px-2 pb-1 text-[10px] font-medium text-zinc-400">Teamspace</div>
        {pages.map((page) => {
          const active = selected === page;
          return (
            <button
              key={page}
              type="button"
              onClick={() => !compact && setSelected(page)}
              className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-xs transition-colors ${
                active ? 'bg-white font-medium text-zinc-900 shadow-2xs' : 'text-zinc-600 hover:bg-black/5'
              }`}
            >
              <FileText className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
              <span className="truncate">{page}</span>
            </button>
          );
        })}
      </div>
      <div className="col-span-5 flex flex-col justify-center pl-1 space-y-1.5">
        <Folder className="h-4 w-4 text-zinc-400" />
        <div className="font-display text-xs font-semibold text-zinc-900 truncate">{selected}</div>
        <div className="h-1.5 w-full rounded bg-zinc-200/80" />
        <div className="h-1.5 w-3/4 rounded bg-zinc-200/60" />
      </div>
    </div>
  );
}

// 09. Law of Common Region — Pinterest Boards
export function CommonRegionDemo({ mode, size = 'compact' }: DemoProps) {
  const compact = size === 'compact';
  const pins = [
    { title: 'Sculpted Lounge', author: 'Studio K', bg: 'from-[#E2DDD5] to-[#C8BFB2]' },
    { title: 'Warm Ceramic', author: 'Atelier M', bg: 'from-[#D6DEE2] to-[#A9BBC4]' },
  ];

  if (mode === 'bad') {
    return (
      <div className="grid grid-cols-2 gap-2 text-xs">
        {pins.map((pin) => (
          <div key={pin.title} className="space-y-1">
            <div className={`${compact ? 'h-20' : 'h-28'} rounded bg-gradient-to-br ${pin.bg}`} />
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-zinc-800">{pin.title}</span>
              <span className="text-zinc-400">{pin.author}</span>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 text-xs">
      {pins.map((pin) => (
        <div
          key={pin.title}
          className="rounded-xl border border-zinc-200/90 bg-[#F7F7F5] p-2 transition-colors hover:border-zinc-300"
        >
          <div className={`${compact ? 'h-20' : 'h-28'} rounded-lg bg-gradient-to-br ${pin.bg} relative`}>
            <span className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#E60023] text-white">
              <Bookmark className="h-3 w-3 fill-current" />
            </span>
          </div>
          <div className="mt-2 px-0.5">
            <div className="text-[11px] font-semibold text-zinc-900 truncate">{pin.title}</div>
            <div className="text-[10px] text-zinc-500 truncate">{pin.author}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

// 10. Law of Prägnanz — Apple (Dark Titanium Studio)
export function PragnanzDemo({ mode, size = 'compact' }: DemoProps) {
  const compact = size === 'compact';

  if (mode === 'bad') {
    return (
      <div className="rounded-lg border-2 border-dashed border-amber-400/70 bg-[#1B1D24] p-3 text-center">
        <div className="font-mono text-[10px] text-amber-400 -rotate-1">★ LIMITED FLASH OFFER ★</div>
        <div className="mt-1 text-sm font-bold text-white">LAPTOP PRO X-9000 ULTRA</div>
        <div className="mt-1 text-[10px] text-zinc-400">
          16-Core · 4K · USB-C · 22h Battery · Save $100 Today!
        </div>
        <div className="mt-2 flex justify-center gap-1.5">
          <span className="rounded bg-amber-500 px-2 py-0.5 text-[10px] font-bold text-black">BUY NOW</span>
          <span className="rounded border border-white/25 px-2 py-0.5 text-[10px] text-zinc-300">SPECS</span>
          <span className="rounded border border-white/25 px-2 py-0.5 text-[10px] text-zinc-300">COMPARE</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col items-center justify-center text-center">
      <div className={`${compact ? 'text-lg' : 'text-2xl'} font-display font-semibold tracking-tight text-white`}>
        MacBook Air
      </div>
      <div className="mt-0.5 text-xs text-zinc-400">Supercharged by pure simplicity.</div>
      <div className="mt-2.5 flex items-center gap-4 text-xs font-medium text-[#6C8CFF]">
        <span className="inline-flex items-center">Learn more <ChevronRight className="h-3 w-3" /></span>
        <span className="inline-flex items-center">Buy <ChevronRight className="h-3 w-3" /></span>
      </div>
      <div
        className={`${compact ? 'mt-4 h-9 w-32' : 'mt-6 h-14 w-52'} rounded-t-xl border-x-2 border-t-2 border-zinc-600 bg-gradient-to-b from-zinc-800 via-zinc-900 to-black shadow-[0_-8px_24px_-8px_rgba(108,140,255,0.3)]`}
      />
      <div className={`${compact ? 'h-1.5 w-36' : 'h-2 w-60'} rounded-b-md bg-gradient-to-r from-zinc-600 via-zinc-300 to-zinc-600`} />
    </div>
  );
}

// 11. Law of Uniform Connectedness — Figma Prototype Canvas
export function ConnectednessDemo({ mode, size = 'compact' }: DemoProps) {
  const [activeStep, setActiveStep] = useState(1);
  const compact = size === 'compact';
  const steps = ['Cart', 'Shipping', 'Confirm'];

  if (mode === 'bad') {
    return (
      <div className="flex h-full flex-col justify-center studio-dot-grid rounded-lg p-3">
        <div className="flex items-center justify-between">
          {steps.map((step, i) => (
            <button
              key={step}
              type="button"
              onClick={() => !compact && setActiveStep(i)}
              className="rounded-lg border border-zinc-300 bg-white px-2.5 py-2 text-center"
            >
              <div className="font-mono text-[10px] text-zinc-400">0{i + 1}</div>
              <div className="text-[11px] font-medium text-zinc-700">{step}</div>
            </button>
          ))}
        </div>
        <p className="mt-3 text-center text-[10px] text-zinc-500">
          Detached frames without connector pathways feel unrelated.
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-center studio-dot-grid rounded-lg p-3.5">
      <div className="relative flex items-center justify-between">
        <div className="absolute left-7 right-7 top-4 h-0.5 bg-zinc-300" />
        <motion.div
          animate={{ width: activeStep === 0 ? '0%' : activeStep === 1 ? '44%' : '82%' }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className="absolute left-7 top-4 h-0.5 bg-[#0D99FF]"
        />
        {steps.map((step, i) => {
          const completed = i <= activeStep;
          const isCurrent = i === activeStep;
          return (
            <button
              key={step}
              type="button"
              onClick={() => !compact && setActiveStep(i)}
              className="relative z-10 flex flex-col items-center gap-1.5"
            >
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-lg border text-xs font-mono font-medium transition-all ${
                  isCurrent
                    ? 'border-[#0D99FF] bg-[#0D99FF] text-white shadow-[0_0_0_3px_rgba(13,153,255,0.2)]'
                    : completed
                      ? 'border-[#0D99FF] bg-white text-[#0D99FF]'
                      : 'border-zinc-300 bg-white text-zinc-500'
                }`}
              >
                {i < activeStep ? <Check className="h-3.5 w-3.5" /> : i + 1}
              </div>
              <span className={`text-[11px] font-medium ${completed ? 'text-zinc-900' : 'text-zinc-400'}`}>
                {step}
              </span>
            </button>
          );
        })}
      </div>
      {!compact && (
        <div className="mt-5 text-center font-mono text-[11px] text-zinc-500">
          Flow state: <span className="font-semibold text-[#0D99FF]">{steps[activeStep]}</span>
        </div>
      )}
    </div>
  );
}
