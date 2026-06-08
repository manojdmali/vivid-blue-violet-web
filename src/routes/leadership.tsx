import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import leader1 from "@/assets/leader-1.jpg";
import leader2 from "@/assets/leader-2.jpg";

export const Route = createFileRoute("/leadership")({
  head: () => ({
    meta: [
      { title: "Leadership — Legacy Management Services" },
      {
        name: "description",
        content:
          "Meet Mr. Dhananjay M. Patil and CA R. R. Pingle — 28+ and 27+ years of leadership in banking, audit, compliance and technology advisory.",
      },
      { property: "og:title", content: "Leadership — Legacy Management Services" },
      {
        property: "og:description",
        content: "Banking, audit and technology leadership behind Legacy Management Services.",
      },
      { property: "og:url", content: "/leadership" },
      { name: "twitter:title", content: "Leadership — Legacy Management Services" },
      {
        name: "twitter:description",
        content: "Banking, audit and technology leadership behind Legacy Management Services.",
      },
    ],
    links: [{ rel: "canonical", href: "/leadership" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          name: "Leadership — Legacy Management Services",
          description:
            "Meet Mr. Dhananjay M. Patil and CA R. R. Pingle — 28+ and 27+ years of leadership in banking, audit, compliance and technology advisory.",
          url: "/leadership",
          mainEntity: {
            "@type": "ItemList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                item: {
                  "@type": "Person",
                  name: "Mr. Dhananjay M. Patil",
                  jobTitle: "Banking & IT Consultant",
                  description:
                    "A seasoned banking and fintech professional with more than 28 years of rich experience in the co-operative banking and financial services sector.",
                  knowsAbout: [
                    "Banking Operations",
                    "Digital Transformation",
                    "CBS Integration",
                    "Governance & Regulatory Compliance",
                    "Strategic Planning",
                  ],
                },
              },
              {
                "@type": "ListItem",
                position: 2,
                item: {
                  "@type": "Person",
                  name: "CA R. R. Pingle",
                  jobTitle: "Professional Associate",
                  description:
                    "A Fellow Chartered Accountant (F.C.A.) with over 27 years of professional experience in audit, due diligence, banking consultancy, governance and risk advisory.",
                  knowsAbout: [
                    "Statutory Audit",
                    "Due Diligence",
                    "Merger Evaluation",
                    "SAF Compliance",
                    "Governance Advisory",
                  ],
                },
              },
            ],
          },
        }),
      },
    ],
  }),
  component: LeadershipPage,
});

const leaders = [
  {
    image: leader1,
    name: "Mr. Dhananjay M. Patil",
    role: "Banking & IT Consultant",
    intro:
      "A seasoned banking and fintech professional with more than 28 years of rich experience in the co-operative banking and financial services sector.",
    expertise: [
      "Banking Operations & Administration",
      "Business Development & Institutional Growth",
      "Digital Transformation & CBS Integration",
      "Governance & Regulatory Compliance",
      "Strategic Planning & Institutional Restructuring",
      "Risk Management & Recovery Systems",
    ],
    roles: [
      "Vice President — Business Development",
      "Director — Business Development",
      "Acting CEO / Deputy General Manager",
      "Chief Executive Officer",
      "Expert Director in Urban Co-operative Banking",
    ],
    contributions: [
      "CBS & Digital Banking Implementations",
      "Technology Transformation Projects",
      "NPA Management & Recovery Strategies",
      "Regulatory Strengthening Initiatives",
      "Strategic Banking Partnerships",
      "Institutional Advisory Assignments",
    ],
  },
  {
    image: leader2,
    name: "CA R. R. Pingle",
    role: "Professional Associate",
    intro:
      "A Fellow Chartered Accountant (F.C.A.) with over 27 years of professional experience in audit, due diligence, banking consultancy, governance and risk advisory.",
    expertise: [
      "Statutory, Internal & Concurrent Audits",
      "Due Diligence of Banks & Financial Institutions",
      "Merger Evaluation & Strategic Acquisition Review",
      "SAF Compliance & Regulatory Advisory",
      "Governance Strengthening Assignments",
    ],
    roles: [],
    contributions: [
      "Critical co-operative banking assignments across Maharashtra",
      "Audit, assurance and risk advisory mandates",
      "Governance and compliance review programs",
    ],
  },
] as const;

function LeadershipPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <section className="hero-gradient text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Leadership
          </div>
          <h1 className="mt-4 font-display text-4xl md:text-6xl leading-[1.05] max-w-3xl">
            Five decades of combined experience in{" "}
            <span className="italic text-accent">banking, audit & technology</span>.
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28 space-y-24">
        {leaders.map((p, idx) => (
          <article
            key={p.name}
            className={`grid md:grid-cols-12 gap-10 items-start ${idx % 2 ? "md:[&>*:first-child]:order-2" : ""}`}
          >
            <div className="md:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-primary">
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  width={800}
                  height={1000}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-primary/90 to-transparent text-primary-foreground">
                  <div className="font-display text-xl">{p.name}</div>
                  <div className="text-xs uppercase tracking-[0.18em] text-accent mt-1">
                    {p.role}
                  </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-7">
              <h2 className="font-display text-3xl md:text-4xl text-foreground">{p.name}</h2>
              <div className="mt-1 text-sm uppercase tracking-[0.2em] text-violet font-semibold">
                {p.role}
              </div>
              <p className="mt-5 text-muted-foreground leading-relaxed">{p.intro}</p>

              <div className="mt-8 grid sm:grid-cols-2 gap-6">
                <Block title="Core Expertise" items={p.expertise} />
                {p.roles.length > 0 && <Block title="Senior Roles" items={p.roles} />}
                <Block
                  title="Key Contributions"
                  items={p.contributions}
                  full={p.roles.length === 0}
                />
              </div>
            </div>
          </article>
        ))}
      </section>

      <SiteFooter />
    </div>
  );
}

function Block({ title, items, full }: { title: string; items: readonly string[]; full?: boolean }) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{title}</h3>
      <ul className="mt-3 space-y-2 text-sm text-foreground">
        {items.map((i) => (
          <li key={i} className="flex gap-2.5">
            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-violet" />
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}
