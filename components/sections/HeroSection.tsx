import { EMAIL_CTA_LINK } from "@/data/contact";

export function HeroSection() {
  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-8 shadow-sm sm:p-10">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <p className="font-accent-serif text-sm uppercase tracking-[0.18em] text-[var(--accent-strong)]">
            Email Copywriter and Marketer
          </p>

          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
            I provide strategic email copy that drives opens, clicks, and
            conversions.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
            I partner with founders and teams to build conversion-focused email
            campaigns through clear messaging, structured testing, and practical
            execution support.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#work"
              className="inline-flex items-center justify-center rounded-md bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-strong)]"
            >
              View My Work
            </a>
            <a
              href={EMAIL_CTA_LINK}
              className="inline-flex items-center justify-center rounded-md border border-[var(--border)] px-5 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--accent)]"
            >
              Book a Discovery Call
            </a>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-[color-mix(in_oklab,var(--accent)_30%,var(--surface))] p-8">
          <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-[var(--accent)]/60 blur-2xl" />
          <div className="relative">
            <p className="font-accent-serif text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
              Profile
            </p>
            <p className="mt-3 text-2xl font-bold leading-tight">
              Owolerose
              <br />
              Email Copywriter
            </p>
            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
              Replace this card with your headshot to complete the same visual
              rhythm as your reference layout.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
