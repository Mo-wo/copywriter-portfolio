const SERVICES = [
  {
    title: "Email Copywriting",
    description:
      "Persuasive email copy crafted for welcome, nurture, launch, and retention campaigns.",
  },
  {
    title: "Newsletter Strategy",
    description:
      "Audience-centered newsletter planning that improves consistency, relevance, and click behavior.",
  },
  {
    title: "Mailchimp Campaign Setup",
    description:
      "Campaign setup, list segmentation support, and structured A/B testing for subject lines.",
  },
];

export function ServicesSection() {
  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm sm:p-8">
      <p className="font-accent-serif text-sm uppercase tracking-[0.18em] text-[var(--accent-strong)]">
        Services
      </p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        Most Popular Services
      </h2>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {SERVICES.map((service) => (
          <article
            key={service.title}
            className="rounded-lg border border-[var(--border)] bg-[var(--background)] p-5"
          >
            <span className="inline-flex rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-semibold text-[var(--accent-contrast)]">
              Service
            </span>
            <h3 className="mt-4 text-xl font-semibold leading-tight">
              {service.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              {service.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
