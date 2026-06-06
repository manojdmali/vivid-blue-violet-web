import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SectionHeading } from "@/components/SectionHeading";
import { services } from "@/lib/content";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Legacy Management Services" },
      {
        name: "description",
        content:
          "Banking advisory, RBI compliance, CBS transformation, mergers & due diligence, HR and financial consultancy for co-operative banks and NBFCs.",
      },
      { property: "og:title", content: "Our Services — Legacy Management Services" },
      {
        property: "og:description",
        content:
          "Six pillars of consultancy: strategic, compliance, technology, M&A, HR and financial.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <section className="hero-gradient text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Our Services
          </div>
          <h1 className="mt-4 font-display text-4xl md:text-6xl leading-[1.05] max-w-3xl">
            Implementation-focused consultancy across the{" "}
            <span className="italic text-accent">banking value chain</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-primary-foreground/80">
            Specialized solutions for Urban Co-operative Banks, multi-state institutions,
            credit societies, NBFCs and allied financial organizations.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28 space-y-20">
        {services.map((s, i) => (
          <article
            key={s.key}
            id={s.key}
            className="grid md:grid-cols-12 gap-10 scroll-mt-24"
          >
            <div className="md:col-span-5">
              <div className="font-display text-6xl text-gradient">0{i + 1}</div>
              <h2 className="mt-4 font-display text-3xl md:text-4xl text-foreground leading-tight">
                {s.title}
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">{s.summary}</p>
            </div>
            <ul className="md:col-span-7 grid sm:grid-cols-2 gap-4 self-start">
              {s.items.map((it) => (
                <li
                  key={it}
                  className="rounded-xl border border-border bg-card p-5 text-sm text-card-foreground shadow-card hover:-translate-y-0.5 hover:shadow-elegant transition"
                >
                  <span className="block h-1 w-8 rounded-full bg-gradient-to-r from-accent to-violet mb-3" />
                  {it}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <SiteFooter />
    </div>
  );
}
