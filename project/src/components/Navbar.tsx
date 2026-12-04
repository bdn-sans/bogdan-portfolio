import { useEffect, useState } from 'react';
import { Github, Menu, X } from 'lucide-react';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

const githubUrl = 'https://github.com/bdn-sans';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? 'border-night-border bg-night/85 backdrop-blur-md'
          : 'border-transparent bg-transparent'
      }`}
    >
      <nav aria-label="Main navigation" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-10 lg:px-24">
        <a href="#home" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-violet-glow/50 bg-night-raised font-display text-sm font-bold text-violet-soft shadow-glow transition-shadow duration-300 group-hover:shadow-glow-lg">
            BB
          </span>
          <span className="hidden font-display text-sm font-medium tracking-wide text-ink-primary sm:inline">
            Bogdan Belyaev
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm text-ink-muted transition-colors duration-200 hover:bg-night-raised hover:text-ink-primary"
            >
              {link.label}
            </a>
          ))}
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="ml-2 rounded-md p-2 text-ink-muted transition-colors duration-200 hover:bg-night-raised hover:text-violet-soft"
          >
            <Github className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="rounded-md p-2 text-ink-primary transition-colors hover:bg-night-raised md:hidden"
        >
          {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-night-border bg-night/95 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-1 px-6 py-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm text-ink-muted transition-colors hover:bg-night-raised hover:text-ink-primary"
              >
                {link.label}
              </a>
            ))}
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 flex items-center gap-2 rounded-md px-3 py-2.5 text-sm text-ink-muted transition-colors hover:bg-night-raised hover:text-violet-soft"
            >
              <Github className="h-5 w-5" aria-hidden="true" />
              GitHub
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
