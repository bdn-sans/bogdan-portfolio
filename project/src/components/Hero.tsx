import { ArrowDown, Github } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden bg-hero-landscape bg-cover bg-center">
      <div className="mx-auto w-full max-w-6xl px-6 pb-24 pt-32 sm:px-10 lg:px-24">
        <div className="max-w-3xl">
          <p className="mb-6 animate-fade-up font-display text-[0.7rem] font-medium uppercase tracking-[0.35em] text-violet-soft sm:text-xs">
            Computer Science · Game Development · AI
          </p>

          <h1
            className="animate-fade-up font-display text-5xl font-bold leading-[1.1] tracking-tight text-ink-primary sm:text-6xl lg:text-7xl"
            style={{ animationDelay: '0.1s' }}
          >
            Bogdan <span className="text-gradient">Belyaev</span>
          </h1>

          <p
            className="mt-5 animate-fade-up font-display text-xl font-medium text-violet-soft sm:text-2xl"
            style={{ animationDelay: '0.2s' }}
          >
            Developer. Game Creator. Problem Solver.
          </p>

          <p
            className="mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-ink-muted sm:text-lg"
            style={{ animationDelay: '0.3s' }}
          >
            I&apos;m a high school student from Dushanbe, Tajikistan, passionate about programming,
            game development, and exploring the intersection of technology and human creativity.
          </p>

          <div className="mt-10 flex animate-fade-up flex-col gap-4 sm:flex-row" style={{ animationDelay: '0.4s' }}>
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-lg bg-violet-glow px-7 py-3.5 font-display text-sm font-semibold text-night transition-all duration-300 hover:bg-violet-soft hover:shadow-glow-lg"
            >
              Explore My Projects
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center rounded-lg border border-night-border bg-night-surface/60 px-7 py-3.5 font-display text-sm font-semibold text-ink-primary backdrop-blur-sm transition-all duration-300 hover:border-violet-glow/60 hover:text-violet-soft"
            >
              More About Me
            </a>
            <a
              href="https://github.com/bdn-sans"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3.5 text-ink-muted transition-colors duration-300 hover:text-violet-soft"
            >
              <Github className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float-slow text-ink-muted transition-colors hover:text-violet-soft"
      >
        <ArrowDown className="h-6 w-6" aria-hidden="true" />
      </a>
    </section>
  );
}
