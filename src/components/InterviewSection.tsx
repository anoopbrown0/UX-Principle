import React from 'react';
import { InterviewWheel } from './InterviewWheel';

interface InterviewSectionProps {
  onOpenLaw: (lawId: string) => void;
}

export function InterviewSection({ onOpenLaw }: InterviewSectionProps) {
  return (
    <section
      id="interview-prep"
      aria-labelledby="interview-section-heading"
      className="pt-2 pb-10"
    >
      <InterviewWheel onOpenLaw={onOpenLaw} />
    </section>
  );
}
