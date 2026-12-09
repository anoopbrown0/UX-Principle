import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Play,
  Plus,
  Check,
  ArrowRight,
  Star,
  ShieldCheck,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import type { DemoProps } from './Chapter1And2Demos';

// Choice Overload — Netflix (Dark Native)
export function ChoiceOverloadDemo({ mode, size = 'compact' }: DemoProps) {
  const compact = size === 'compact';
  const overloadTitles = [
    'Signal', 'Orbit', 'Drift', 'Echoes', 'Pulse', 'Horizon',
    'Noir 9', 'Atlas', 'Vesper', 'Kite', 'Zero', 'Harbor',
  ];

  if (mode === 'bad') {
    return (
      <div className="space-y-2">
        <div className="text-[11px] font-medium text-zinc-400">All 4,200 Movies (Unsorted)</div>
        <div className="grid grid-cols-4 gap-1.5">
          {overloadTitles.map((t) => (
            <div
              key={t}
              className="rounded bg-white/8 border border-white/10 px-1.5 py-2 text-center text-[10px] text-zinc-300 truncate"
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="rounded-xl bg-gradient-to-br from-[#2B1216] via-[#17171F] to-[#111218] border border-white/10 p-4">
        <div className="font-mono text-[10px] font-semibold text-[#E50914] tracking-wider">
          TOP PICK FOR YOU · 98% MATCH
        </div>
        <div className={`mt-1 font-display font-bold text-white ${compact ? 'text-base' : 'text-xl'}`}>
          The Design Mind
        </div>
        <p className="mt-1 text-[11px] text-zinc-400">
          Curated documentary · 48m
        </p>
        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-md bg-white px-3.5 py-1.5 text-xs font-bold text-black hover:bg-zinc-200 transition-colors"
          >
            <Play className="h-3.5 w-3.5 fill-current" /> Play
          </button>
          <button
            type="button"
            className="inline-flex items-center gap-1 rounded-md bg-white/12 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/20 transition-colors"
          >
            <Plus className="h-3.5 w-3.5" /> My List
          </button>
        </div>
      </div>
    </div>
  );
}

// Paradox of the Active User — Canva
export function ParadoxActiveUserDemo({ mode, size = 'compact' }: DemoProps) {
  const compact = size === 'compact';
  const [accentIdx, setAccentIdx] = useState(0);
  const [headline, setHeadline] = useState('Summer Launch');
  const palettes = [
    'from-[#2554FF] to-[#5E81FF]',
    'from-[#0E7C61] to-[#28B994]',
    'from-[#D94423] to-[#F26B4B]',
  ];

  if (mode === 'bad') {
    return (
      <div className="space-y-2 text-xs">
        <div className="font-semibold text-zinc-900">Before You Start — Read Manual (12 Pages)</div>
        <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-2.5 text-[11px] text-zinc-600 space-y-1">
          <div>Chapter 1: Understanding RGB Canvas Layers</div>
          <div>Chapter 2: Vector Bounding Anchor Coordinates</div>
          <div>Chapter 3: Exporting PDF Bleed Profiles</div>
        </div>
        <button type="button" className="w-full rounded bg-zinc-800 py-1.5 text-[11px] text-white">
          Continue to Page 2 of 12
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-[11px]">
        <span className="font-semibold text-zinc-900">Starter Poster (Click to edit)</span>
        <div className="flex items-center gap-1.5">
          {palettes.map((p, i) => (
            <button
              key={p}
              type="button"
              aria-label={`Select color palette ${i + 1}`}
              onClick={() => !compact && setAccentIdx(i)}
              className={`h-4 w-4 rounded-full bg-gradient-to-br ${p} ${
                accentIdx === i ? 'ring-2 ring-offset-1 ring-zinc-900' : ''
              }`}
            />
          ))}
        </div>
      </div>

      <div
        className={`rounded-xl bg-gradient-to-br ${palettes[accentIdx]} p-5 text-white text-center transition-all`}
      >
        <input
          type="text"
          readOnly={compact}
          value={headline}
          onChange={(e) => setHeadline(e.target.value)}
          aria-label="Editable poster title"
          className="w-full bg-transparent text-center font-display text-lg font-bold text-white border border-dashed border-white/50 rounded-md px-2 py-1 focus:border-white focus:outline-none"
        />
        <div className="mt-1.5 text-[11px] text-white/85">
          Type directly or swap colors — zero manual required.
        </div>
      </div>
    </div>
  );
}

// Mental Model — Trello Kanban Board
export function MentalModelDemo({ mode, size = 'compact' }: DemoProps) {
  const compact = size === 'compact';
  const [col, setCol] = useState<number>(1);
  const columns = ['To Do', 'Doing', 'Done'];

  if (mode === 'bad') {
    return (
      <div className="space-y-1.5 font-mono text-[10px] text-zinc-600">
        <div className="font-semibold text-zinc-900">TASK_RECORDS_TABLE</div>
        <div className="rounded border border-zinc-200 p-2 space-y-1">
          <div>id: 8821 | state_enum: 0x02 | owner_fk: 14</div>
          <div>id: 8822 | state_enum: 0x01 | owner_fk: 09</div>
          <div>id: 8823 | state_enum: 0x03 | owner_fk: 14</div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 gap-2">
      {columns.map((name, i) => (
        <div key={name} className="rounded-lg bg-[#F1F2F4] p-2 space-y-2 min-h-[118px]">
          <div className="text-[11px] font-semibold text-zinc-700">{name}</div>
          {col === i ? (
            <motion.div
              layoutId="trelloCard"
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              className="rounded-md bg-white border border-zinc-200/90 p-2 shadow-2xs space-y-1.5"
            >
              <div className="text-[11px] font-medium text-zinc-900">Launch homepage</div>
              {!compact && (
                <button
                  type="button"
                  onClick={() => setCol((prev) => (prev + 1) % 3)}
                  className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#0052CC] hover:underline"
                >
                  Move <ArrowRight className="h-2.5 w-2.5" />
                </button>
              )}
            </motion.div>
          ) : (
            <div className="rounded-md border border-dashed border-zinc-300/80 p-2 text-[10px] text-zinc-400">
              {i === 0 ? 'Write copy' : i === 2 ? 'Ship icons' : 'Drop here'}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// Chunking — Wise Money Transfer
export function ChunkingDemo({ mode }: DemoProps) {
  if (mode === 'bad') {
    return (
      <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-3 text-xs leading-relaxed text-zinc-600">
        Sending USD1000.00 with variable transfer fee USD4.85 leaving net amount USD995.15 converted at guaranteed mid-market exchange rate 0.9214 delivering EUR916.93 estimated arrival today 16:40 UTC reference #8849201485.
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between rounded-lg border border-zinc-200 bg-white px-3 py-2">
        <span className="text-xs text-zinc-500">You send</span>
        <span className="font-mono text-sm font-bold text-zinc-900 tabular-nums">$1,000.00 USD</span>
      </div>
      <div className="flex items-center justify-between px-3 text-[11px] text-zinc-500">
        <span>Low fee · $4.85</span>
        <span className="font-mono tabular-nums">Rate · 0.9214</span>
      </div>
      <div className="flex items-center justify-between rounded-lg bg-[#9FE870]/30 border border-[#163300]/15 px-3 py-2.5">
        <span className="text-xs font-medium text-[#163300]">Recipient gets</span>
        <span className="font-mono text-sm font-bold text-[#163300] tabular-nums">€916.93 EUR</span>
      </div>
    </div>
  );
}

// Working Memory — GitHub Live Password Rules
export function WorkingMemoryDemo({ mode, size = 'compact' }: DemoProps) {
  const compact = size === 'compact';
  const [pw, setPw] = useState('Design2026!');

  const rules = [
    { label: 'At least 8 characters', ok: pw.length >= 8 },
    { label: 'Includes a number', ok: /\d/.test(pw) },
    { label: 'Includes a capital letter', ok: /[A-Z]/.test(pw) },
  ];

  if (mode === 'bad') {
    return (
      <div className="space-y-2.5 text-xs">
        <label className="block font-medium text-zinc-800">Create password</label>
        <input
          type="password"
          readOnly
          value="short"
          className="w-full rounded-lg border border-red-400 px-3 py-1.5 text-xs"
        />
        <p className="text-[11px] text-red-600">
          Password does not meet security policy described on Step 1.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-zinc-900">Create password</span>
        <span className="font-mono text-[10px] text-zinc-400">Live check</span>
      </div>
      <input
        type="text"
        readOnly={compact}
        value={pw}
        onChange={(e) => setPw(e.target.value)}
        aria-label="Password input"
        className="w-full rounded-lg border border-zinc-300 px-3 py-1.5 font-mono text-xs text-zinc-900 focus:border-[#2554FF] focus:outline-none"
      />
      <div className="space-y-1">
        {rules.map((r) => (
          <div key={r.label} className="flex items-center gap-2 text-[11px]">
            <span
              className={`flex h-3.5 w-3.5 items-center justify-center rounded-full ${
                r.ok ? 'bg-emerald-600 text-white' : 'bg-zinc-200 text-zinc-400'
              }`}
            >
              <Check className="h-2.5 w-2.5" />
            </span>
            <span className={r.ok ? 'text-zinc-700' : 'text-zinc-400'}>{r.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Cognitive Load — Typeform
export function CognitiveLoadDemo({ mode, size = 'compact' }: DemoProps) {
  const compact = size === 'compact';
  const [choice, setChoice] = useState('Product Design');
  const options = ['Product Design', 'Frontend Dev', 'Founder'];

  if (mode === 'bad') {
    return (
      <div className="grid grid-cols-2 gap-1.5 text-[10px]">
        <input readOnly placeholder="1. Full legal name" className="rounded border border-zinc-300 px-1.5 py-1" />
        <input readOnly placeholder="2. Role / department" className="rounded border border-zinc-300 px-1.5 py-1" />
        <input readOnly placeholder="3. Company revenue" className="rounded border border-zinc-300 px-1.5 py-1" />
        <input readOnly placeholder="4. Current tools used" className="rounded border border-zinc-300 px-1.5 py-1" />
        <input readOnly placeholder="5. Monthly budget" className="rounded border border-zinc-300 px-1.5 py-1" />
        <input readOnly placeholder="6. Referral code" className="rounded border border-zinc-300 px-1.5 py-1" />
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="text-[11px] font-mono text-[#2554FF]">1 → Quick Question</div>
      <div className="font-display text-base font-bold text-zinc-900">
        What brings you here today?
      </div>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => !compact && setChoice(opt)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              choice === opt
                ? 'border-zinc-900 bg-zinc-900 text-white'
                : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

// Selective Attention — Substack Reader
export function SelectiveAttentionDemo({ mode }: DemoProps) {
  if (mode === 'bad') {
    return (
      <div className="grid grid-cols-3 gap-2 text-[10px]">
        <div className="col-span-2 space-y-1.5">
          <div className="rounded bg-amber-100 px-2 py-1 font-bold text-amber-800">
            FLASH SALE: 70% OFF SUBSCRIPTIONS!!
          </div>
          <div className="font-semibold text-zinc-900 text-xs">Why Calm Reading Wins</div>
          <p className="text-zinc-500">Good writing needs space without banners fighting for your eyes...</p>
        </div>
        <div className="space-y-1.5">
          <div className="rounded bg-zinc-200 p-1.5 text-center font-bold text-zinc-600">AD BANNER</div>
          <div className="rounded bg-zinc-200 p-1.5 text-center text-zinc-600">POPULAR #1–10</div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xs space-y-2 py-1">
      <div className="flex items-center gap-1.5 text-[10px] font-medium text-[#FF6719]">
        <BookOpen className="h-3 w-3" /> Design Notes · 3 min read
      </div>
      <div className="font-display text-base font-bold text-zinc-900 leading-snug">
        Why calm typography keeps readers focused
      </div>
      <p className="text-xs leading-relaxed text-zinc-600">
        When sidebars and flashing ads disappear, attention flows naturally from headline to final paragraph.
      </p>
    </div>
  );
}

// Cognitive Bias — Booking.com Transparent Social Proof
export function CognitiveBiasDemo({ mode }: DemoProps) {
  if (mode === 'bad') {
    return (
      <div className="space-y-2 text-xs">
        <div className="rounded bg-red-600 px-2.5 py-1 text-[10px] font-bold text-white">
          HURRY! 47 PEOPLE VIEWING · ONLY 0.5 ROOMS LEFT IN 00:19!
        </div>
        <div className="flex items-center justify-between">
          <span className="font-semibold text-zinc-900">Harbor Hotel</span>
          <span className="font-mono text-zinc-900">$129*</span>
        </div>
        <div className="text-[10px] text-zinc-400">
          *Excludes $68 resort fee + $34 cleaning fee added on final screen.
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="font-display text-sm font-bold text-zinc-900">Harbor Boutique Hotel</div>
          <div className="mt-0.5 flex items-center gap-1 text-[11px] text-zinc-600">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            <span className="font-semibold text-zinc-900">9.4 Wonderful</span>
            <span>· 640 verified stays</span>
          </div>
        </div>
        <div className="text-right">
          <div className="font-mono text-sm font-bold text-zinc-900 tabular-nums">$184</div>
          <div className="text-[10px] text-zinc-500">All taxes included</div>
        </div>
      </div>

      <div className="flex items-center gap-1.5 rounded-lg bg-emerald-50 border border-emerald-200/70 px-2.5 py-1.5 text-[11px] font-medium text-emerald-800">
        <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
        Free cancellation until May 12 · No hidden fees
      </div>
    </div>
  );
}

// Flow — Medium Distraction-Free Editor
export function FlowDemo({ mode, size = 'compact' }: DemoProps) {
  const compact = size === 'compact';
  const [draft, setDraft] = useState('Great interfaces fade into the background while you create.');

  if (mode === 'bad') {
    return (
      <div className="space-y-2 text-[10px]">
        <div className="flex flex-wrap gap-1 border-b border-zinc-200 pb-1.5 font-mono text-zinc-600">
          <span className="rounded border px-1">Font</span>
          <span className="rounded border px-1">12pt</span>
          <span className="rounded border px-1">B</span>
          <span className="rounded border px-1">I</span>
          <span className="rounded border px-1">Margin</span>
          <span className="rounded border px-1">Macro</span>
          <span className="rounded border px-1">XML</span>
        </div>
        <div className="rounded border border-amber-300 bg-amber-50 p-1.5 text-amber-800">
          Reminder: Update billing preferences before continuing!
        </div>
        <div className="text-zinc-500">Draft text squeezed below noisy toolbars...</div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-sm space-y-2 py-1">
      <div className="flex items-center justify-between text-[10px] text-zinc-400">
        <span className="inline-flex items-center gap-1">
          <Sparkles className="h-3 w-3 text-zinc-400" /> Draft · Saved
        </span>
        <span>Focus mode</span>
      </div>
      <div className="font-display text-base font-bold text-zinc-900">Designing for Flow</div>
      <textarea
        rows={compact ? 2 : 3}
        readOnly={compact}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        aria-label="Focused writing area"
        className="w-full resize-none bg-transparent text-xs leading-relaxed text-zinc-700 focus:outline-none"
      />
    </div>
  );
}
