import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SectionHeading } from "@/components/SectionHeading";
import { services, whyChoose, clients } from "@/lib/content";
import heroVideo from "@/assets/hero-bg.mp4.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Legacy Management Services — Banking, Compliance & Technology Advisory" },
      {
        name: "description",
        content:
          "Pune-based consultancy for Urban Co-operative Banks, NBFCs and financial institutions: governance, RBI compliance, CBS, mergers and strategic advisory.",
      },
      { property: "og:title", content: "Legacy Management Services" },
      {
        property: "og:description",
        content:
          "Banking, governance, compliance and technology transformation advisory for co-operative banks across India.",
      },
      { property: "og:url", content: "/" },
      { name: "twitter:title", content: "Legacy Management Services" },
      {
        name: "twitter:description",
        content:
          "Banking, governance, compliance and technology transformation advisory for co-operative banks across India.",
      },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Legacy Management Services",
          url: "/",
          potentialAction: {
            "@type": "SearchAction",
            target: "/services?q={search_term_string}",
            "query-input": "required name=search_term_string",
          },
        }),
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      {/* Hero with full-width video background */}
      <section className="relative isolate overflow-hidden text-primary-foreground min-h-[88vh] flex items-end">
        {/* Video layer */}
        <div className="absolute inset-0 -z-20">
          <video
            src={heroVideo.url}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="h-full w-full object-cover"
            aria-hidden="true"
          />
        </div>
        {/* Color & gradient overlays */}
        <div
          className="absolute inset-0 -z-10 hero-gradient opacity-80"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-t from-primary via-primary/60 to-primary/20"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 -z-10 opacity-[0.18] mix-blend-overlay"
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="relative mx-auto w-full max-w-7xl px-6 pt-32 pb-20 md:pt-40 md:pb-28 grid md:grid-cols-12 gap-10 items-end">
          <div className="md:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-accent backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Banking · Tech · Compliance
            </div>
            <h1 className="mt-7 font-display text-5xl sm:text-6xl md:text-8xl leading-[0.95] tracking-[-0.02em]">
              Strategic advisory <br className="hidden md:block" />
              for the{" "}
              <span className="italic font-normal text-accent">co-operative banking</span>{" "}
              sector.
            </h1>
            <p className="mt-7 max-w-2xl text-base md:text-lg text-primary-foreground/85 leading-relaxed font-light">
              Legacy Management Services partners with Urban Co-operative Banks, NBFCs
              and financial institutions to deliver governance, RBI compliance, CBS
              transformation, mergers and institutional growth — end to end.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-accent-foreground shadow-xl shadow-accent/30 hover:brightness-95 transition"
              >
                Schedule a Consultation →
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 bg-primary-foreground/5 backdrop-blur px-7 py-3.5 text-sm font-medium text-primary-foreground hover:bg-primary-foreground/10 transition"
              >
                Explore Services
              </Link>
            </div>
          </div>

          <div className="md:col-span-4">
            <div className="rounded-2xl border border-primary-foreground/15 bg-primary/40 backdrop-blur-md p-6 shadow-2xl shadow-primary/40">
              <div className="text-[11px] uppercase tracking-[0.24em] text-accent font-semibold">
                We serve
              </div>
              <ul className="mt-4 space-y-3 text-sm">
                {clients.map((c) => (
                  <li key={c} className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent" />
                    <span className="text-primary-foreground/90">{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats / pillars strip */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            ["28+", "Years in Banking"],
            ["27+", "Years in Audit"],
            ["6", "Service Pillars"],
            ["1", "Trusted Partner"],
          ].map(([k, v]) => (
            <div key={v}>
              <div className="font-display text-4xl text-gradient">{k}</div>
              <div className="mt-1 text-sm text-muted-foreground">{v}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              Six pillars of <span className="text-gradient">institutional excellence</span>
            </>
          }
          description="Implementation-oriented consultancy across the full banking value chain — from governance and risk to digital transformation."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <article
              key={s.key}
              className="group relative rounded-2xl border border-border bg-card p-7 shadow-card hover:-translate-y-1 hover:shadow-elegant transition"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-xs text-muted-foreground">0{i + 1}</span>
                <span className="h-8 w-8 rounded-full bg-gradient-to-br from-accent to-violet opacity-90 group-hover:scale-110 transition" />
              </div>
              <h3 className="mt-5 font-display text-xl text-foreground">{s.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.summary}</p>
              <Link
                to="/services"
                hash={s.key}
                className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-violet hover:text-accent transition"
              >
                Learn more →
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Why choose */}
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28 grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Why Legacy
            </div>
            <h2 className="mt-4 font-display text-3xl md:text-5xl leading-tight">
              A trusted, one-stop platform for{" "}
              <span className="italic text-accent">UCB requirements</span>.
            </h2>
            <p className="mt-5 text-primary-foreground/75 leading-relaxed">
              We combine deep banking experience, audit rigour and technology fluency
              with a result-oriented, implementation-focused approach.
            </p>
          </div>
          <ul className="md:col-span-7 grid sm:grid-cols-2 gap-x-8 gap-y-4">
            {whyChoose.map((w) => (
              <li
                key={w}
                className="flex gap-3 py-3 border-b border-primary-foreground/10 text-sm text-primary-foreground/90"
              >
                <span className="text-accent">✓</span>
                {w}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="rounded-3xl border border-border bg-surface p-10 md:p-16 grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8">
            <h2 className="font-display text-3xl md:text-5xl leading-tight text-foreground">
              Let's strengthen your institution — together.
            </h2>
            <p className="mt-5 text-muted-foreground max-w-2xl">
              Talk to our team about governance, compliance, CBS migration, mergers
              or strategic advisory. We respond within one working day.
            </p>
          </div>
          <div className="md:col-span-4 flex md:justify-end">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-lg shadow-accent/20 hover:brightness-95 transition"
            >
              Schedule a Consultation →
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
