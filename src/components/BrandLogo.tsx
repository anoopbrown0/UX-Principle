import React from 'react';

interface BrandLogoProps {
  className?: string;
}

/**
 * Diagonal-striped two-tone blue UX mark extracted from the uploaded design
 * paired with simple Principle text in the website display font.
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
        className="block h-[0.78em] w-auto shrink-0 object-contain dark:hidden select-none"
        draggable={false}
      />
      <img
        src="/ux-mark-dark.png"
        alt=""
        aria-hidden="true"
        className="hidden h-[0.78em] w-auto shrink-0 object-contain dark:block select-none"
        draggable={false}
      />
      <span className="text-[#0D0E11] dark:text-white">Principle</span>
    </span>
  );
}
