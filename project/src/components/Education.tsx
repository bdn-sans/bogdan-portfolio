import { GraduationCap, MapPin, CalendarDays } from 'lucide-react';
import { Section } from '@/components/Section';

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Where I Study">
      <div className="flex max-w-2xl items-start gap-5 rounded-2xl border border-night-border bg-night-surface p-7 transition-all duration-300 hover:border-violet-glow/50 hover:shadow-glow">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-glow/10 text-violet-glow">
          <GraduationCap className="h-6 w-6" aria-hidden="true" />
        </div>
        <div>
          <h3 className="font-display text-lg font-semibold text-ink-primary">
            Russian-Tajik Secondary General Education School
          </h3>
          <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-violet-glow" aria-hidden="true" />
              Dushanbe, Tajikistan
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4 text-violet-glow" aria-hidden="true" />
              Expected graduation: June 2027
            </span>
          </div>
        </div>
      </div>
    </Section>
  );
}
