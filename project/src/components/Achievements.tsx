import { Medal, Code2, Award, Rocket, ExternalLink } from 'lucide-react';
import { Section } from '@/components/Section';

const achievements = [
  {
    icon: Medal,
    title: 'Republican Olympiad in Informatics',
    details: [
      'Bronze Medal, Grade 8',
      'Bronze Medal, Grade 9',
      'National-level academic competition',
    ],
  },
  {
    icon: Code2,
    title: 'Codeforces',
    details: [
      'Handle: UnexpectedGuy',
      'Current rating: 1626',
      'Peak rating: 1676',
    ],
    link: { href: 'https://codeforces.com/profile/UnexpectedGuy', label: 'View profile' },
  },
  {
    icon: Award,
    title: 'American Space Dushanbe',
    details: ['Certificate of Achievement', 'Go Programming & Web Development'],
  },
  {
    icon: Rocket,
    title: 'NASA Space Apps Challenge',
    details: ['Participant, 2023, 2024, and 2025'],
  },
];

export function Achievements() {
  return (
    <Section id="achievements" eyebrow="Achievements" title="Milestones & Achievements">
      <div className="grid gap-6 sm:grid-cols-2">
        {achievements.map((item) => (
          <article
            key={item.title}
            className="group rounded-2xl border border-night-border bg-night-surface p-7 transition-all duration-300 hover:border-violet-glow/50 hover:shadow-glow"
          >
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-glow/10 text-violet-glow transition-colors duration-300 group-hover:bg-violet-glow/20">
              <item.icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="font-display text-lg font-semibold text-ink-primary">{item.title}</h3>
            <ul className="mt-3 space-y-1.5">
              {item.details.map((detail) => (
                <li key={detail} className="text-sm leading-relaxed text-ink-muted">
                  {detail}
                </li>
              ))}
            </ul>
            {item.link && (
              <a
                href={item.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-violet-soft transition-colors hover:text-ink-primary"
              >
                {item.link.label}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
