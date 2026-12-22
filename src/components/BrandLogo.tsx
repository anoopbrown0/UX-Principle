import React from 'react';

interface BrandLogoProps {
  className?: string;
}

/**
 * Exact uploaded UX mark paired with Principle in the website display font.
 */
export function BrandLogo({ className = '' }: BrandLogoProps) {
  return (
    <span
      className={`inline-flex items-center gap-[0.2em] font-display font-bold leading-none tracking-[-0.03em] whitespace-nowrap select-none ${className}`}
    >
      <img
        src="/ux-mark.png"
        alt=""
        aria-hidden="true"
        className="h-[0.82em] w-auto shrink-0 object-contain select-none"
        draggable={false}
      />
      <span className="text-[#1B1A1A] dark:text-white">Principle</span>
    </span>
  );
}
