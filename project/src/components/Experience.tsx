import { Bot, Lightbulb, GraduationCap } from 'lucide-react';
import { Section } from '@/components/Section';

const entries = [
  {
    icon: Bot,
    org: 'League of Robots Dushanbe',
    role: 'Robotics & Programming Instructor',
    description: 'Helped students explore programming and robotics through educational activities.',
  },
  {
    icon: Lightbulb,
    org: 'American Space Dushanbe',
    role: 'Makerspace Participant',
    description:
      'Participated in educational programs focused on 3D technology, Go programming, and web development.',
  },
  {
    icon: GraduationCap,
    org: "Founder's School",
    role: 'Co-founder & Developer',
    description:
      'Co-founded a startup during a three-month incubation program, contributing to frontend development, backend logic, and product development.',
  },
];

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Experience Beyond the Classroom">
      <ol className="relative ml-3 space-y-12 border-l border-night-border pl-8">
        {entries.map((entry) => (
          <li key={entry.org} className="relative">
            <span
              className="absolute -left-[45px] flex h-7 w-7 items-center justify-center rounded-full border border-violet-glow/50 bg-night text-violet-glow"
              aria-hidden="true"
            >
              <entry.icon className="h-3.5 w-3.5" />
            </span>
            <h3 className="font-display text-xl font-semibold text-ink-primary">{entry.org}</h3>
            <p className="mt-1 text-sm font-medium text-violet-soft">{entry.role}</p>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
              {entry.description}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
