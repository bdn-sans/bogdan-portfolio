import { Github, Mail } from 'lucide-react';

const email = 'belaevbogdan363@gmail.com';

export function Footer() {
  return (
    <footer className="border-t border-night-border bg-night-surface/50">
      <div className="mx-auto max-w-6xl px-6 py-12 sm:px-10 lg:px-24">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-violet-glow/50 bg-night-raised font-display text-sm font-bold text-violet-soft">
                BB
              </span>
              <div>
                <p className="font-display text-sm font-semibold text-ink-primary">
                  Bogdan Belyaev
                </p>
                <p className="text-xs text-ink-muted">Dushanbe, Tajikistan</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/bdn-sans"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="rounded-md p-2 text-ink-muted transition-colors hover:bg-night-raised hover:text-violet-soft"
            >
              <Github className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${email}`}
              aria-label="Send an email"
              className="rounded-md p-2 text-ink-muted transition-colors hover:bg-night-raised hover:text-violet-soft"
            >
              <Mail className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <blockquote className="mt-10 max-w-md text-sm italic leading-relaxed text-ink-muted">
          &ldquo;Nothing is particularly hard if you divide it into small jobs.&rdquo;
          <span className="mt-1 block not-italic text-xs uppercase tracking-widest text-violet-soft">
            — Henry Ford
          </span>
        </blockquote>

        <p className="mt-10 text-xs text-ink-muted">
          &copy; {new Date().getFullYear()} Bogdan Belyaev. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
