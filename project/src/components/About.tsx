import { Quote } from 'lucide-react';
import { Section } from '@/components/Section';

const paragraphs = [
  "I'm Bogdan, a student from Tajikistan interested in Computer Science, programming, and game development.",
  'I enjoy solving algorithmic problems, experimenting with new technologies, and turning ideas into working projects.',
  'Over time, my interests have expanded from competitive programming to interactive storytelling and AI-driven experiences.',
  "I'm particularly interested in how technology can create meaningful interactions between people and digital worlds.",
  "Currently, I'm exploring game development and working on my own project, Intent.",
];

export function About() {
  return (
    <Section id="about" eyebrow="About" title="A Little About Me">
      <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
        <div className="space-y-5 text-base leading-relaxed text-ink-muted sm:text-lg">
          {paragraphs.map((text) => (
            <p key={text.slice(0, 24)}>{text}</p>
          ))}
        </div>

        <aside className="self-start rounded-2xl border border-night-border bg-night-surface p-8 shadow-glow">
          <Quote className="mb-4 h-6 w-6 text-violet-glow" aria-hidden="true" />
          <p className="font-display text-lg font-medium leading-relaxed text-ink-primary">
            I want to build things that make people think, explore, and experience something
            meaningful.
          </p>
        </aside>
      </div>
    </Section>
  );
}
