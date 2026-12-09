import React from 'react';
import { Lock } from 'lucide-react';

export type ShowcaseSize = 'compact' | 'featured' | 'interactive';

interface BrowserFrameProps {
  domain: string;
  size?: ShowcaseSize;
  mode?: 'good' | 'bad';
  darkViewport?: boolean;
  children: React.ReactNode;
}

export function BrowserFrame({
  domain,
  size = 'compact',
  mode = 'good',
  darkViewport = false,
  children,
}: BrowserFrameProps) {
  const isCompact = size === 'compact';
  const isFeatured = size === 'featured';

  return (
    <div
      className={`overflow-hidden rounded-xl border transition-all duration-200 ${
        darkViewport
          ? mode === 'bad'
            ? 'border-amber-500/50 bg-[#121318]'
            : 'border-white/12 bg-[#121318]'
          : mode === 'bad'
            ? 'border-amber-300 bg-white'
            : 'border-zinc-200/90 bg-white'
      } ${size === 'interactive' ? 'shadow-[0_14px_38px_-14px_rgba(13,14,17,0.16)]' : 'shadow-[0_4px_16px_-8px_rgba(13,14,17,0.08)]'}`}
    >
      {/* Sleek modern browser chrome */}
      <div
        className={`flex items-center justify-between border-b px-3 ${
          darkViewport
            ? 'border-white/10 bg-[#181A20]'
            : 'border-zinc-200/80 bg-[#F7F7F5]'
        } ${isCompact ? 'py-1.5' : 'py-2.5'}`}
      >
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className={`h-2 w-2 rounded-full ${darkViewport ? 'bg-white/20' : 'bg-zinc-300'}`} />
          <span className={`h-2 w-2 rounded-full ${darkViewport ? 'bg-white/20' : 'bg-zinc-300'}`} />
          <span className={`h-2 w-2 rounded-full ${darkViewport ? 'bg-white/20' : 'bg-zinc-300'}`} />
        </div>

        <div
          className={`flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 font-mono ${
            darkViewport
              ? 'border-white/10 bg-[#0F1115] text-zinc-400'
              : 'border-zinc-200/80 bg-white text-zinc-500'
          } ${isCompact ? 'text-[10px] max-w-[165px]' : 'text-[11px] max-w-[260px]'}`}
        >
          <Lock className="h-2.5 w-2.5 shrink-0 opacity-60" />
          <span className="truncate">{domain}</span>
        </div>

        <div
          className={`w-12 text-right font-mono text-[10px] font-medium ${
            mode === 'bad'
              ? darkViewport
                ? 'text-amber-400'
                : 'text-amber-700'
              : darkViewport
                ? 'text-zinc-400'
                : 'text-zinc-500'
          }`}
        >
          {mode === 'good' ? 'Clear' : 'Broken'}
        </div>
      </div>

      {/* Live Website Viewport */}
      <div
        className={`relative ${
          darkViewport ? 'bg-[#111216] text-zinc-100' : 'bg-white text-zinc-900'
        } ${
          isCompact
            ? 'h-[192px] overflow-hidden p-3.5 select-none'
            : isFeatured
              ? 'h-[260px] overflow-hidden p-5 sm:p-6 flex flex-col justify-center'
              : 'min-h-[320px] sm:min-h-[348px] p-5 sm:p-7 flex flex-col justify-center'
        }`}
      >
        {children}
      </div>
    </div>
  );
}
