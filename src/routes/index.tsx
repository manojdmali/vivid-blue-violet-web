import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SectionHeading } from "@/components/SectionHeading";
import { HeroMotif } from "@/components/HeroMotif";
import { useParallax } from "@/hooks/use-parallax";
import { useReveal } from "@/hooks/use-reveal";
import { services, whyChoose, clients } from "@/lib/content";
import heroBanner from "@/assets/hero-banner.jpg";
import leader1 from "@/assets/leader-1.jpg";
import leader2 from "@/assets/leader-2.jpg";
import {
  ShieldCheck,
  Scale,
  Landmark,
  BookOpenCheck,
  ArrowRight,
  CheckCircle2,
  Building2,
  Sparkles,
  Award,
  Briefcase,
  Quote,
} from "lucide-react";

const homeLeaders = [
  {
    image: leader1,
    name: "Mr. Dhananjay M. Patil",
    role: "Banking & IT Consultant",
    years: "28+",
    tagline:
      "Seasoned banking and fintech leader across co-operative banking, digital transformation and CBS integration.",
    tags: ["CBS & Digital Banking", "Governance", "Strategic Planning"],
  },
  {
    image: leader2,
    name: "CA R. R. Pingle",
    role: "Professional Associate",
    years: "27+",
    tagline:
      "Fellow Chartered Accountant with deep expertise in audit, due diligence, governance and risk advisory.",
    tags: ["Statutory Audit", "Due Diligence", "SAF Compliance"],
  },
] as const;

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
        }),
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const scrollY = useParallax();
  // Parallax layer offsets (capped to feel weighty, not jittery)
  const bgY = Math.min(scrollY * 0.35, 260);
  const gridY = Math.min(scrollY * 0.18, 160);
  const motifY = Math.min(scrollY * -0.12, 0);
  const contentY = Math.min(scrollY * 0.08, 80);
  const contentOpacity = Math.max(1 - scrollY / 600, 0);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteHeader />

      {/* HERO — futuristic banner with parallax */}
      <section className="relative overflow-hidden border-b-4 border-accent bg-[oklch(0.16_0.04_260)] min-h-[760px]">
        {/* Layer 1: parallax banner image */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -top-20 will-change-transform"
          style={{
            transform: `translate3d(0, ${bgY}px, 0) scale(1.08)`,
          }}
        >
          <img
            src={heroBanner}
            alt=""
            width={1920}
            height={1080}
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
          {/* Dark vignette + saffron glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.16_0.04_260)]/95 via-[oklch(0.18_0.05_260)]/75 to-[oklch(0.18_0.05_260)]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.16_0.04_260)] via-transparent to-[oklch(0.16_0.04_260)]/60" />
        </div>

        {/* Layer 2: pulsing saffron / green orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-20 h-[420px] w-[420px] rounded-full bg-accent/40 animate-pulse-glow"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 bottom-0 h-[480px] w-[480px] rounded-full bg-violet/30 animate-pulse-glow"
          style={{ animationDelay: "1.5s" }}
        />

        {/* Layer 3: futuristic grid w/ parallax */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 futuristic-grid opacity-50 will-change-transform"
          style={{ transform: `translate3d(0, ${gridY}px, 0)` }}
        />

        {/* Layer 4: scanline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent animate-scan-y"
        />

        {/* Layer 5: SVG motif (counter-parallax for depth) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 will-change-transform"
          style={{ transform: `translate3d(0, ${motifY}px, 0)` }}
        >
          <HeroMotif className="absolute -right-40 top-1/2 -translate-y-1/2 h-[760px] w-[760px] opacity-70 hidden md:block mix-blend-screen" />
          <HeroMotif className="absolute inset-0 m-auto h-[520px] w-[520px] opacity-20 md:hidden mix-blend-screen" />
        </div>

        {/* Corner brackets — HUD feel */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-6 hidden md:block">
          <span className="absolute left-0 top-0 h-6 w-6 border-l-2 border-t-2 border-accent/80" />
          <span className="absolute right-0 top-0 h-6 w-6 border-r-2 border-t-2 border-accent/80" />
          <span className="absolute left-0 bottom-0 h-6 w-6 border-l-2 border-b-2 border-accent/80" />
          <span className="absolute right-0 bottom-0 h-6 w-6 border-r-2 border-b-2 border-accent/80" />
        </div>

        {/* Content */}
        <div
          className="relative mx-auto max-w-7xl px-6 py-24 md:py-32 grid md:grid-cols-12 gap-12 items-center"
          style={{
            transform: `translate3d(0, ${contentY}px, 0)`,
            opacity: contentOpacity,
          }}
        >
          <div className="md:col-span-7">
            {/* Emblem badge */}
            <div className="inline-flex items-center gap-3 rounded-sm border border-accent/40 bg-white/5 backdrop-blur-md px-3 py-2 shadow-[0_0_30px_-10px_oklch(0.70_0.19_50)]">
              <Sparkles size={14} className="text-accent animate-pulse" />
              <span className="text-[11px] uppercase tracking-[0.22em] font-semibold text-accent">
                Bharat · Pune · Est. Institution
              </span>
            </div>

            <p className="mt-8 font-[var(--font-devanagari)] text-2xl md:text-3xl text-accent italic drop-shadow-[0_2px_20px_oklch(0.70_0.19_50/0.6)]">
              विश्वास · निष्ठा · सेवा
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-tight text-white drop-shadow-[0_2px_30px_rgba(0,0,0,0.6)]">
              Strategic Advisory for the{" "}
              <span className="text-gradient">Co-operative Banking</span>{" "}
              Sector of Bharat
            </h1>
            <p className="mt-6 max-w-2xl text-base md:text-lg text-white/80 leading-relaxed">
              Legacy Management Services partners with Urban Co-operative Banks, NBFCs and
              financial institutions to deliver governance, RBI compliance, CBS
              transformation, mergers and institutional growth — with the discipline of
              a public institution and the agility of a modern advisory.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-sm bg-accent px-7 py-3.5 text-sm font-semibold text-accent-foreground shadow-[0_10px_40px_-10px_oklch(0.70_0.19_50/0.8)] hover:shadow-[0_15px_50px_-10px_oklch(0.70_0.19_50)] hover:-translate-y-0.5 transition-all"
              >
                Schedule a Consultation
                <ArrowRight size={16} className="group-hover:translate-x-1 transition" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-sm border border-white/30 bg-white/5 backdrop-blur-md px-7 py-3.5 text-sm font-semibold text-white hover:bg-white hover:text-primary transition"
              >
                View Services Directory
              </Link>
            </div>

            {/* Compliance pills */}
            <div className="mt-8 flex flex-wrap gap-2 text-[11px] uppercase tracking-wider">
              {["RBI Aligned", "Co-op Sector", "NABARD Practices", "CBS Certified Partners"].map(
                (t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-white/5 backdrop-blur px-2.5 py-1 text-white/85 font-semibold"
                  >
                    <CheckCircle2 size={12} className="text-violet" /> {t}
                  </span>
                ),
              )}
            </div>
          </div>

          {/* Holographic notice board */}
          <div className="md:col-span-5 animate-float-y">
            <div className="relative rounded-sm border border-accent/40 bg-[oklch(0.20_0.04_260)]/70 backdrop-blur-xl shadow-[0_30px_80px_-20px_oklch(0.70_0.19_50/0.5)]">
              <div className="tricolor-bar h-1.5 w-full" />
              <div className="p-7">
                <div className="flex items-center gap-3 border-b border-white/15 pb-4">
                  <span className="grid h-12 w-12 place-items-center rounded-sm bg-accent text-accent-foreground shadow-[0_0_30px_oklch(0.70_0.19_50/0.5)]">
                    <Landmark size={22} />
                  </span>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.22em] text-accent">
                      Official Mandate
                    </div>
                    <div className="font-display text-lg text-white leading-tight">
                      Whom We Serve
                    </div>
                  </div>
                </div>
                <ul className="mt-5 space-y-3 text-sm">
                  {clients.map((c, i) => (
                    <li key={c} className="flex items-start gap-3">
                      <span className="mt-0.5 grid h-5 w-5 place-items-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground">
                        {i + 1}
                      </span>
                      <span className="text-white/85">{c}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex items-center justify-between border-t border-dashed border-white/15 pt-4 text-[11px] uppercase tracking-wider text-white/60">
                  <span>Ref. No. LMS/UCB/2026</span>
                  <span className="text-violet font-semibold inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-violet animate-pulse" /> Active
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats — gazette-style */}
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6 py-10 grid grid-cols-2 md:grid-cols-4 divide-x divide-primary-foreground/15">
          {[
            ["28+", "Years in Banking"],
            ["27+", "Years in Audit"],
            ["06", "Service Pillars"],
            ["100%", "Implementation Focus"],
          ].map(([k, v]) => (
            <div key={v} className="px-6 first:pl-0 last:pr-0">
              <div className="font-display text-4xl md:text-5xl text-accent">{k}</div>
              <div className="mt-1 text-xs uppercase tracking-[0.18em] text-primary-foreground/75">
                {v}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services — departments grid */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <SectionHeading
            eyebrow="Departments of Practice"
            title={
              <>
                Six pillars of{" "}
                <span className="text-accent">institutional excellence</span>
              </>
            }
            description="Implementation-oriented consultancy across the full banking value chain — from governance and risk to digital transformation."
          />
          <Link
            to="/services"
            className="text-sm font-semibold text-primary hover:text-accent inline-flex items-center gap-1"
          >
            Full Directory <ArrowRight size={14} />
          </Link>
        </div>

        <div className="mt-12 grid gap-px bg-border md:grid-cols-2 lg:grid-cols-3 border border-border rounded-sm overflow-hidden">
          {services.map((s, i) => {
            const Icon = [Landmark, ShieldCheck, BookOpenCheck, Building2, Scale, Landmark][i] || Landmark;
            return (
              <article
                key={s.key}
                className="group bg-card p-7 hover:bg-surface transition relative"
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-sm bg-primary/5 text-primary border border-primary/15 group-hover:bg-accent group-hover:text-accent-foreground group-hover:border-accent transition">
                    <Icon size={22} />
                  </span>
                  <span className="font-display text-xs uppercase tracking-widest text-muted-foreground">
                    Dept. {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl text-primary leading-tight">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {s.summary}
                </p>
                <Link
                  to="/services"
                  hash={s.key}
                  className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-violet hover:text-accent transition"
                >
                  Read Charter <ArrowRight size={14} />
                </Link>
                <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-accent group-hover:w-full transition-all duration-300" />
              </article>
            );
          })}
        </div>
      </section>

      {/* Why choose — official notice */}
      <section className="relative bg-surface border-y-4 border-double border-primary/30">
        <div className="absolute inset-x-0 top-0 tricolor-bar h-1" />
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-24 grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-violet">
              <span className="h-px w-8 bg-violet" /> Public Notice
            </div>
            <h2 className="mt-4 font-display text-3xl md:text-5xl leading-tight text-primary">
              A trusted, one-stop platform for{" "}
              <span className="italic text-accent">UCB requirements</span>.
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              We combine deep banking experience, audit rigour and technology fluency
              with a result-oriented, implementation-focused approach — in the
              tradition of India's strongest financial institutions.
            </p>
            <div className="mt-8 inline-flex items-center gap-3 rounded-sm border border-primary/20 bg-card px-4 py-3">
              <span className="ashoka-chakra h-8 w-8 text-primary" aria-hidden="true" />
              <div className="text-xs">
                <div className="font-semibold text-primary uppercase tracking-wider">
                  Bharat First
                </div>
                <div className="text-muted-foreground">Serving Co-operative Bharat since inception</div>
              </div>
            </div>
          </div>
          <ul className="md:col-span-7 grid sm:grid-cols-2 gap-x-8">
            {whyChoose.map((w, i) => (
              <li
                key={w}
                className="flex gap-3 py-4 border-b border-border text-sm text-foreground/85"
              >
                <span className="font-display text-accent font-semibold">
                  {String(i + 1).padStart(2, "0")}.
                </span>
                <span>{w}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Leadership — reveal on scroll */}
      <LeadershipReveal />

      {/* CTA — official summons style */}

      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="relative overflow-hidden rounded-sm border-2 border-primary bg-primary text-primary-foreground p-10 md:p-16">
          <div className="absolute inset-x-0 top-0 tricolor-bar h-1.5" />
          <div
            aria-hidden="true"
            className="ashoka-chakra absolute -right-20 -bottom-20 h-80 w-80 text-primary-foreground/10"
          />
          <div className="relative grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8">
              <div className="text-[11px] uppercase tracking-[0.22em] text-accent font-semibold">
                Request for Consultation
              </div>
              <h2 className="mt-3 font-display text-3xl md:text-5xl leading-tight">
                Let's strengthen your institution — together.
              </h2>
              <p className="mt-5 text-primary-foreground/80 max-w-2xl">
                Talk to our team about governance, compliance, CBS migration, mergers
                or strategic advisory. We respond within one working day.
              </p>
            </div>
            <div className="md:col-span-4 flex md:justify-end">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-sm bg-accent px-7 py-3.5 text-sm font-semibold text-accent-foreground shadow-lg hover:brightness-95 transition"
              >
                Submit Request <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

function LeadershipReveal() {
  const [ref, visible] = useReveal<HTMLDivElement>(0.15);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[oklch(0.16_0.04_260)] text-white"
    >
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 futuristic-grid opacity-30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/4 h-[420px] w-[420px] rounded-full bg-accent/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 h-[460px] w-[460px] rounded-full bg-violet/25 blur-3xl"
      />
      <div className="absolute inset-x-0 top-0 tricolor-bar h-1" />

      <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-28">
        {/* Section heading */}
        <div
          className="max-w-3xl transition-all duration-700 ease-out"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(24px)",
          }}
        >
          <div className="inline-flex items-center gap-2 rounded-sm border border-accent/40 bg-white/5 backdrop-blur px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] font-semibold text-accent">
            <Sparkles size={12} className="animate-pulse" /> The People Behind LMS
          </div>
          <h2 className="mt-6 font-display text-3xl md:text-5xl leading-[1.1]">
            Led by <span className="text-gradient">five decades</span> of banking,
            audit & technology mastery.
          </h2>
          <p className="mt-5 text-white/70 leading-relaxed">
            Our founding leadership brings deep institutional experience across
            co-operative banking, digital transformation and regulatory advisory.
          </p>
        </div>

        {/* Leader cards */}
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {homeLeaders.map((p, i) => (
            <article
              key={p.name}
              className="group relative rounded-sm border border-white/10 bg-[oklch(0.20_0.04_260)]/70 backdrop-blur-xl overflow-hidden shadow-[0_30px_80px_-30px_oklch(0.70_0.19_50/0.4)] transition-all duration-700 ease-out hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_40px_100px_-30px_oklch(0.70_0.19_50/0.6)]"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible
                  ? "translateY(0) scale(1)"
                  : "translateY(48px) scale(0.98)",
                transitionDelay: visible ? `${200 + i * 180}ms` : "0ms",
              }}
            >
              {/* Corner accents */}
              <span className="pointer-events-none absolute left-3 top-3 h-4 w-4 border-l-2 border-t-2 border-accent/70 z-10" />
              <span className="pointer-events-none absolute right-3 top-3 h-4 w-4 border-r-2 border-t-2 border-accent/70 z-10" />
              <span className="pointer-events-none absolute left-3 bottom-3 h-4 w-4 border-l-2 border-b-2 border-accent/70 z-10" />
              <span className="pointer-events-none absolute right-3 bottom-3 h-4 w-4 border-r-2 border-b-2 border-accent/70 z-10" />

              <div className="tricolor-bar h-1 w-full" />

              <div className="grid sm:grid-cols-5 gap-0">
                {/* Portrait */}
                <div className="sm:col-span-2 relative aspect-[4/5] sm:aspect-auto overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    width={640}
                    height={800}
                    className="h-full w-full object-cover grayscale-[35%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.16_0.04_260)] via-[oklch(0.16_0.04_260)]/30 to-transparent" />
                  {/* Years badge */}
                  <div className="absolute left-4 bottom-4 rounded-sm border border-accent/50 bg-[oklch(0.16_0.04_260)]/80 backdrop-blur px-3 py-2">
                    <div className="font-display text-2xl text-accent leading-none">
                      {p.years}
                    </div>
                    <div className="text-[9px] uppercase tracking-[0.18em] text-white/70 mt-0.5">
                      Years
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="sm:col-span-3 p-6 md:p-8 flex flex-col">
                  <Quote size={22} className="text-accent/70" />
                  <h3 className="mt-3 font-display text-2xl text-white leading-tight">
                    {p.name}
                  </h3>
                  <div className="mt-1 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-semibold text-accent">
                    {i === 0 ? <Briefcase size={12} /> : <Award size={12} />}
                    {p.role}
                  </div>
                  <p className="mt-4 text-sm text-white/75 leading-relaxed">
                    {p.tagline}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="inline-flex items-center gap-1.5 rounded-sm border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] uppercase tracking-wider font-semibold text-white/85"
                      >
                        <CheckCircle2 size={10} className="text-violet" /> {t}
                      </span>
                    ))}
                  </div>
                  <Link
                    to="/leadership"
                    className="mt-auto pt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-white transition"
                  >
                    View full profile <ArrowRight size={14} />
                  </Link>
                </div>
              </div>

              {/* Bottom scan line */}
              <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-accent group-hover:w-full transition-all duration-500" />
            </article>
          ))}
        </div>

        <div
          className="mt-12 flex justify-center transition-all duration-700 ease-out"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(16px)",
            transitionDelay: visible ? "600ms" : "0ms",
          }}
        >
          <Link
            to="/leadership"
            className="inline-flex items-center gap-2 rounded-sm border border-white/25 bg-white/5 backdrop-blur px-6 py-3 text-sm font-semibold text-white hover:bg-accent hover:text-accent-foreground hover:border-accent transition"
          >
            Meet the full leadership <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

