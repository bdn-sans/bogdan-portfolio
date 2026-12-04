import { Mail, Github, Code2, ArrowUpRight } from 'lucide-react';
import { Section } from '@/components/Section';

const email = 'belaevbogdan363@gmail.com';

const channels = [
  {
    icon: Mail,
    label: 'Email',
    value: email,
    href: `mailto:${email}`,
    external: false,
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/bdn-sans',
    href: 'https://github.com/bdn-sans',
    external: true,
  },
  {
    icon: Code2,
    label: 'Codeforces',
    value: 'codeforces.com/profile/UnexpectedGuy',
    href: 'https://codeforces.com/profile/UnexpectedGuy',
    external: true,
  },
];

export function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Have an idea? Let's connect.">
      <p className="max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
        I&apos;m always interested in learning, building new things, and connecting with people
        who enjoy creating.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {channels.map((channel) => (
          <a
            key={channel.label}
            href={channel.href}
            {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="group rounded-2xl border border-night-border bg-night-surface p-6 transition-all duration-300 hover:border-violet-glow/50 hover:shadow-glow"
          >
            <div className="mb-4 flex items-center justify-between">
              <channel.icon className="h-5 w-5 text-violet-glow" aria-hidden="true" />
              <ArrowUpRight
                className="h-4 w-4 text-ink-muted opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                aria-hidden="true"
              />
            </div>
            <p className="font-display text-sm font-semibold text-ink-primary">{channel.label}</p>
            <p className="mt-1 break-all text-sm text-ink-muted">{channel.value}</p>
          </a>
        ))}
      </div>
    </Section>
  );
}
