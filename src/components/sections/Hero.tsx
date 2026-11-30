import { site } from "@/data/content";

export function Hero() {
  return (
    <section
      id="hero"
      className="scene-light bg-dot-grid relative flex min-h-screen flex-col justify-center overflow-hidden px-6 pt-24 lg:px-12"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <p className="mb-6 font-label text-xs tracking-[0.3em] text-ink-soft">
          {site.hero.role.toUpperCase()} — {site.hero.location.toUpperCase()}
        </p>

        <h1 className="text-balance font-display text-5xl leading-[0.95] font-medium tracking-tight text-ink sm:text-7xl lg:text-8xl">
          {site.hero.name}
        </h1>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[2fr_1fr] lg:items-end">
          <p className="max-w-xl text-balance font-display text-2xl leading-snug text-ink lg:text-3xl">
            {site.hero.statement}
          </p>

          <div className="flex flex-col gap-3 font-label text-xs tracking-widest text-ink-soft">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {site.hero.availability}
            </span>
            {site.hero.proof.map((item) => (
              <span key={item}>{item}</span>
            ))}
            <a
              href="#work"
              className="underline decoration-ink/20 underline-offset-4 hover:text-accent hover:decoration-accent"
            >
              SEE THE WORK ↓
            </a>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-6 z-10 flex items-center gap-3 font-label text-xs tracking-widest text-ink-soft transition-colors hover:text-accent lg:left-12"
      >
        <span className="h-8 w-px bg-ink/20" aria-hidden="true" />
        SCROLL
      </a>
    </section>
  );
}
