import { AboutSection } from "@/components/sections/AboutSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { SiteHeader } from "@/components/ui/SiteHeader";

export default function Home() {
  return (
    <div
      id="top"
      className="min-h-screen bg-[var(--background)] text-[var(--foreground)]"
    >
      <SiteHeader />

      <main className="mx-auto w-full max-w-6xl px-6 py-10 lg:px-8">
        <HeroSection />

        <div className="mt-8 grid gap-6">
          <ServicesSection />
          <AboutSection />

          <section
            id="work"
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm"
          >
            <h2 className="text-xl font-semibold tracking-tight">Work</h2>
            <p className="mt-2 text-[var(--muted)]">
              Placeholder shell for the Case Studies section.
            </p>
          </section>

          <section
            id="contact"
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm"
          >
            <h2 className="text-xl font-semibold tracking-tight">Contact</h2>
            <p className="mt-2 text-[var(--muted)]">
              Placeholder shell for contact actions and availability details.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
