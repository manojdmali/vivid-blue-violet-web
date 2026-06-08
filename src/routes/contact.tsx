import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Legacy Management Services" },
      {
        name: "description",
        content:
          "Reach Legacy Management Services in Pune, Maharashtra. Banking & IT consultancy, audit and advisory for co-operative banks.",
      },
      { property: "og:title", content: "Contact — Legacy Management Services" },
      {
        property: "og:description",
        content: "Get in touch with our banking and audit advisory team in Pune.",
      },
      { property: "og:url", content: "/contact" },
      { name: "twitter:title", content: "Contact — Legacy Management Services" },
      {
        name: "twitter:description",
        content: "Get in touch with our banking and audit advisory team in Pune.",
      },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact — Legacy Management Services",
          description:
            "Reach Legacy Management Services in Pune, Maharashtra. Banking & IT consultancy, audit and advisory for co-operative banks.",
          url: "/contact",
          mainEntity: {
            "@type": "Organization",
            name: "Legacy Management Services",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Pune",
              addressRegion: "Maharashtra",
              addressCountry: "IN",
            },
            contactPoint: [
              {
                "@type": "ContactPoint",
                contactType: "Banking & IT Consultancy",
                email: "dmpatil1975@gmail.com",
                telephone: "+91-98600-71555",
              },
              {
                "@type": "ContactPoint",
                contactType: "Audit & Professional Associate",
                email: "caratikant@gmail.com",
                telephone: "+91-94223-05687",
              },
            ],
          },
        }),
      },
    ],
  }),
  component: ContactPage,
});

const contacts = [
  {
    name: "Mr. Dhananjay M. Patil",
    role: "Banking & IT Consultant",
    phone: "+91 98600 71555",
    tel: "+919860071555",
    email: "dmpatil1975@gmail.com",
  },
  {
    name: "CA R. R. Pingle",
    role: "Professional Associate",
    phone: "+91 94223 05687",
    tel: "+919422305687",
    email: "caratikant@gmail.com",
  },
];

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Enquiry from ${form.name || "website visitor"}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}\n${form.email}`,
    );
    window.location.href = `mailto:dmpatil1975@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <section className="hero-gradient text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Contact
          </div>
          <h1 className="mt-4 font-display text-4xl md:text-6xl leading-[1.05] max-w-3xl">
            Let's discuss your{" "}
            <span className="italic text-accent">institutional priorities</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-primary-foreground/80">
            Whether it's governance, CBS migration, due diligence or a strategic
            mandate — our team will respond within one working day.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-6">
          {contacts.map((c) => (
            <div
              key={c.email}
              className="rounded-2xl border border-border bg-card p-7 shadow-card"
            >
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                {c.role}
              </div>
              <h3 className="mt-2 font-display text-2xl text-foreground">{c.name}</h3>
              <div className="mt-5 space-y-2 text-sm">
                <a
                  href={`tel:${c.tel}`}
                  className="flex items-center gap-3 text-foreground hover:text-violet transition"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-secondary text-violet">
                    ☎
                  </span>
                  {c.phone}
                </a>
                <a
                  href={`mailto:${c.email}`}
                  className="flex items-center gap-3 text-foreground hover:text-violet transition"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-secondary text-accent">
                    ✉
                  </span>
                  {c.email}
                </a>
              </div>
            </div>
          ))}

          <div className="rounded-2xl bg-primary text-primary-foreground p-7">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Office
            </div>
            <p className="mt-3 font-display text-xl">Pune, Maharashtra, India</p>
            <p className="mt-2 text-sm text-primary-foreground/70">
              Serving co-operative banks and financial institutions nationwide.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-2xl border border-border bg-surface p-8 md:p-10"
        >
          <h2 className="font-display text-2xl md:text-3xl text-foreground">Send a message</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Tell us a bit about your institution and what you'd like to discuss.
          </p>

          <div className="mt-8 grid gap-5">
            <Field label="Your name">
              <input
                required
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="w-full rounded-md border border-input bg-card px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </Field>
            <Field label="Email address">
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                className="w-full rounded-md border border-input bg-card px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </Field>
            <Field label="How can we help?">
              <textarea
                required
                rows={6}
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                className="w-full rounded-md border border-input bg-card px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent resize-none"
              />
            </Field>

            <button
              type="submit"
              className="inline-flex justify-center items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-lg shadow-accent/20 hover:brightness-95 transition"
            >
              Send Enquiry →
            </button>
            <p className="text-xs text-muted-foreground">
              This opens your email client with the message prefilled.
            </p>
          </div>
        </form>
      </section>

      <SiteFooter />
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
        {label}
      </span>
      <div className="mt-2">{children}</div>
    </label>
  );
}
