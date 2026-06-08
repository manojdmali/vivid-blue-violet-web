import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SectionHeading } from "@/components/SectionHeading";
import { clients } from "@/lib/content";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Legacy Management Services" },
      {
        name: "description",
        content:
          "A Pune-based consultancy promoted by senior banking, fintech, audit and governance professionals serving the co-operative banking ecosystem.",
      },
      { property: "og:title", content: "About — Legacy Management Services" },
      {
        property: "og:description",
        content: "Our profile, mission and commitment to financial institutions across India.",
      },
      { property: "og:url", content: "/about" },
      { name: "twitter:title", content: "About — Legacy Management Services" },
      {
        name: "twitter:description",
        content: "Our profile, mission and commitment to financial institutions across India.",
      },
    ],
    links: [{ rel: "canonical", href: "/about" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About Legacy Management Services",
          description:
            "A Pune-based consultancy promoted by senior banking, fintech, audit and governance professionals serving the co-operative banking ecosystem.",
          url: "/about",
        }),
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <section className="hero-gradient text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            About Us
          </div>
          <h1 className="mt-4 font-display text-4xl md:text-6xl leading-[1.05] max-w-3xl">
            A professionally managed{" "}
            <span className="italic text-accent">consultancy & advisory</span> organization.
          </h1>
          <p className="mt-6 max-w-2xl text-primary-foreground/80">
            Based in Pune, Maharashtra — serving co-operative banks and financial
            institutions across India with comprehensive banking, technology,
            compliance and governance solutions.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28 grid md:grid-cols-12 gap-12">
        <div className="md:col-span-7">
          <SectionHeading
            eyebrow="Professional Profile"
            title={<>Built by practitioners, not theorists.</>}
            description="Legacy Management Services is promoted by experienced professionals from banking, fintech, audit, risk management, governance and strategic advisory — with deep, practical experience in institutional management, technology transformation and regulatory compliance."
          />

          <h3 className="mt-12 font-display text-xl text-foreground">Our Commitment</h3>
          <ul className="mt-4 grid sm:grid-cols-2 gap-x-8 gap-y-3 text-sm text-foreground">
            {[
              "Professional & Ethical Advisory Services",
              "Confidentiality, Integrity & Transparency",
              "Practical & Result-Oriented Solutions",
              "Timely Execution & Coordination Support",
              "Long-Term Institutional Association",
              "Customized Consultancy Services",
            ].map((c) => (
              <li key={c} className="flex gap-2.5 border-b border-border py-2.5">
                <span className="text-accent">◆</span>
                {c}
              </li>
            ))}
          </ul>
        </div>

        <aside className="md:col-span-5">
          <div className="sticky top-24 rounded-2xl border border-border bg-surface p-7">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              We serve
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-foreground">
              {clients.map((c) => (
                <li key={c} className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-violet" />
                  {c}
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-border pt-6">
              <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                We help institutions achieve
              </h4>
              <ul className="mt-4 space-y-3 text-sm text-foreground">
                {[
                  "Sustainable Institutional Growth",
                  "Regulatory Compliance",
                  "Technology Modernization",
                  "Governance Strengthening",
                  "Operational Excellence",
                ].map((c) => (
                  <li key={c} className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-5xl px-6 py-20 md:py-28 text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Our Conclusion
          </div>
          <p className="mt-6 font-display text-2xl md:text-4xl leading-snug">
            We look forward to partnering with Urban Co-operative Banks and Financial
            Institutions as a <span className="italic text-accent">trusted professional advisory</span>{" "}
            and strategic consulting organization — for growth, technology, compliance,
            due diligence and governance excellence.
          </p>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
