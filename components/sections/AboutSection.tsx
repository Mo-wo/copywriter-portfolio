export function AboutSection() {
  return (
    <section
      id="about"
      className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm sm:p-8"
    >
      <p className="font-accent-serif text-sm uppercase tracking-[0.18em] text-[var(--accent-strong)]">
        About
      </p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        Hello! I am a copywriter focused on clarity and conversion.
      </h2>

      <p className="mt-4 text-base leading-8 text-[var(--muted)] sm:text-lg">
        I copy. I write. I convert. My work blends editorial creativity with
        practical marketing outcomes for email campaigns.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <article className="rounded-lg border border-[var(--border)] bg-[var(--background)] p-4 text-center">
          <div className="mx-auto mb-3 h-16 w-16 rounded-full bg-[var(--accent)]" />
          <h3 className="text-lg font-semibold">Nature</h3>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
            Clean language and grounded tone.
          </p>
        </article>
        <article className="rounded-lg border border-[var(--border)] bg-[var(--background)] p-4 text-center">
          <div className="mx-auto mb-3 h-16 w-16 rounded-full bg-[var(--accent)]" />
          <h3 className="text-lg font-semibold">Observations</h3>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
            Audience insights turned into stronger messaging.
          </p>
        </article>
        <article className="rounded-lg border border-[var(--border)] bg-[var(--background)] p-4 text-center">
          <div className="mx-auto mb-3 h-16 w-16 rounded-full bg-[var(--accent)]" />
          <h3 className="text-lg font-semibold">Story Memory</h3>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
            Human storytelling that keeps campaigns relatable.
          </p>
        </article>
      </div>

      <div className="mt-8 space-y-4 border-t border-[var(--border)] pt-6 text-base leading-8 text-[var(--muted)]">
        <p>
          Writing helps me turn business goals into clear audience action. From
          short subject lines to complete campaign flows, I write with intent
          and measurable purpose.
        </p>
        <p>
          I also handle execution in Mailchimp, including list structure, copy
          setup, and subject-line testing, so strategy and delivery stay
          aligned.
        </p>
      </div>
    </section>
  );
}
