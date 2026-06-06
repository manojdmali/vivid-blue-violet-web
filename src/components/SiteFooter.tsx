import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-14 grid gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-md bg-accent text-accent-foreground font-display text-lg font-semibold">
              L
            </span>
            <span className="font-display text-lg">Legacy Management Services</span>
          </div>
          <p className="mt-4 text-sm text-primary-foreground/70 max-w-sm">
            Banking, governance, compliance and technology transformation advisory
            for co-operative banks and financial institutions across India.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/60">
            Navigate
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/services" className="hover:text-accent transition">Services</Link></li>
            <li><Link to="/leadership" className="hover:text-accent transition">Leadership</Link></li>
            <li><Link to="/about" className="hover:text-accent transition">About</Link></li>
            <li><Link to="/contact" className="hover:text-accent transition">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/60">
            Reach Us
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-primary-foreground/80">
            <li>Pune, Maharashtra, India</li>
            <li>
              <a href="tel:+919860071555" className="hover:text-accent">+91 98600 71555</a>
            </li>
            <li>
              <a href="mailto:dmpatil1975@gmail.com" className="hover:text-accent">
                dmpatil1975@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto max-w-7xl px-6 py-5 flex flex-wrap justify-between gap-2 text-xs text-primary-foreground/60">
          <span>© {new Date().getFullYear()} Legacy Management Services. All rights reserved.</span>
          <span>Banking · Compliance · Technology · Advisory</span>
        </div>
      </div>
    </footer>
  );
}
