import { Sparkles, Gamepad2, Layout, Rocket, Users, Globe, Asterisk } from 'lucide-react';
import { Section } from '@/components/Section';
import { Tag } from '@/components/Tag';
import { StatusBadge } from '@/components/StatusBadge';

const nasaEditions = [
  {
    year: '2023',
    title: 'Exo-Skylabs',
    detail: 'A team project with five participants.',
    icon: Users,
  },
  {
    year: '2024',
    title: 'Planetarium-style application',
    detail: 'A visualization-focused team entry.',
    icon: Globe,
  },
  {
    year: '2025',
    title: 'Asteroid impact simulation',
    detail: 'Developed individually and left unfinished.',
    icon: Asterisk,
  },
];

export function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Things I've Been Building">
      <div className="grid gap-6">
        {/* Featured project */}
        <article className="group relative overflow-hidden rounded-2xl border border-violet-glow/30 bg-gradient-to-br from-night-surface via-night-surface to-violet-glow/10 p-8 transition-all duration-300 hover:border-violet-glow/60 hover:shadow-glow-lg sm:p-10">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-violet-glow/20 blur-3xl transition-opacity duration-500 group-hover:opacity-100 sm:opacity-60"
            aria-hidden="true"
          />
          <div className="relative">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-violet-glow/15 px-3 py-1 text-xs font-medium text-violet-soft">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Featured Project
              </span>
              <span className="text-xs font-medium uppercase tracking-widest text-ink-muted">
                Game Development
              </span>
              <StatusBadge label="Early Development" />
            </div>
            <h3 className="font-display text-3xl font-semibold text-ink-primary sm:text-4xl">Intent</h3>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              An experimental first-person narrative adventure focused on natural conversations
              between players and NPCs.
            </p>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
              Instead of selecting predefined dialogue options, players can express themselves in
              their own words. The project explores intent recognition, natural language
              interaction, and AI-driven dialogue within a game world.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Tag label="Unity" />
              <Tag label="C#" />
            </div>
          </div>
        </article>

        <div className="grid gap-6 md:grid-cols-2">
          <article className="group rounded-2xl border border-night-border bg-night-surface p-8 transition-all duration-300 hover:border-violet-glow/50 hover:shadow-glow">
            <div className="mb-4 flex items-center justify-between">
              <Layout className="h-6 w-6 text-violet-glow" aria-hidden="true" />
              <span className="text-xs font-medium uppercase tracking-widest text-ink-muted">
                Frontend Development
              </span>
            </div>
            <h3 className="font-display text-2xl font-semibold text-ink-primary">Unisource</h3>
            <p className="mt-1 text-sm font-medium text-violet-soft">Frontend Developer</p>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              A collaborative development project where I contributed to frontend implementation,
              user interface development, and the overall user experience.
            </p>
          </article>

          <article className="group rounded-2xl border border-night-border bg-night-surface p-8 transition-all duration-300 hover:border-violet-glow/50 hover:shadow-glow">
            <div className="mb-4 flex items-center justify-between">
              <Rocket className="h-6 w-6 text-violet-glow" aria-hidden="true" />
              <span className="text-xs font-medium uppercase tracking-widest text-ink-muted">
                Hackathon Projects
              </span>
            </div>
            <h3 className="font-display text-2xl font-semibold text-ink-primary">
              NASA Space Apps Challenge
            </h3>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Participated in three consecutive NASA Space Apps Challenge events between 2023 and
              2025, exploring software solutions to space-related challenges.
            </p>
            <ul className="mt-5 space-y-3">
              {nasaEditions.map((edition) => (
                <li key={edition.year} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-violet-glow/15 text-violet-soft">
                    <edition.icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-sm leading-relaxed text-ink-muted">
                    <span className="font-medium text-ink-primary">{edition.year}:</span>{' '}
                    {edition.title} — {edition.detail}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>

      <p className="mt-8 flex items-center gap-2 text-sm text-ink-muted">
        <Gamepad2 className="h-4 w-4 text-violet-glow" aria-hidden="true" />
        Every project here is a work in progress — I build to learn, not to ship quickly.
      </p>
    </Section>
  );
}
