import type { ReactNode } from 'react';
import { useReveal } from '@/hooks/useReveal';

interface SectionProps {
  id: string;
  eyebrow?: string;
  title: string;
  children: ReactNode;
  className?: string;
}

export function Section({ id, eyebrow, title, children, className = '' }: SectionProps) {
  const ref = useReveal<HTMLElement>();

  return (
    <section id={id} ref={ref} className={`section-pad mx-auto w-full max-w-6xl scroll-mt-20 ${className}`}>
      {eyebrow && (
        <p className="mb-3 font-display text-xs font-medium uppercase tracking-[0.3em] text-violet-soft">
          {eyebrow}
        </p>
      )}
      <h2 className="mb-10 font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {children}
    </section>
  );
}
