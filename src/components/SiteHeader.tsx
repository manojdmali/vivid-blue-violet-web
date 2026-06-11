import { Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Home,
  Briefcase,
  Users,
  Building2,
  Mail,
  Menu,
  X,
  ArrowRight,
  Landmark,
  Phone,
} from "lucide-react";

const nav = [
  { to: "/", label: "Home", icon: Home },
  { to: "/services", label: "Services", icon: Briefcase },
  { to: "/leadership", label: "Leadership", icon: Users },
  { to: "/about", label: "About", icon: Building2 },
  { to: "/contact", label: "Contact", icon: Mail },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <>
      {/* Top tricolour ribbon — shared across all pages */}
      <div className="h-1 tricolor-bar" />
      {/* Government-style utility strip */}
      <div className="bg-primary text-primary-foreground text-[11px] tracking-wider">
        <div className="mx-auto max-w-7xl px-6 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-2 uppercase">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
            Truth Alone Triumphs
          </span>
          <span className="hidden sm:flex items-center gap-4">
            <span>An Institutional Advisory · Pune, Maharashtra</span>
            <a href="tel:+910000000000" className="hover:text-accent inline-flex items-center gap-1">
              <Phone size={11} /> +91 00000 00000
            </a>
          </span>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          {/* Logo — more visual, icon-driven */}
          <Link to="/" className="flex items-center gap-3 group">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary to-violet text-primary-foreground shadow-md group-hover:shadow-lg transition">
              <Landmark size={20} strokeWidth={2} />
            </span>
            <span className="hidden sm:flex flex-col leading-tight">
              <span className="font-display text-base font-semibold tracking-tight text-foreground">
                Legacy
              </span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                Management
              </span>
            </span>
          </Link>

          {/* Desktop nav — icons + compact labels */}
          <nav className="hidden md:flex items-center gap-1">
            {nav.map((n) => {
              const Icon = n.icon;
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  activeOptions={{ exact: n.to === "/" }}
                  activeProps={{ className: "text-foreground bg-secondary" }}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary/70 transition-colors"
                  title={n.label}
                >
                  <Icon size={16} strokeWidth={2} />
                  <span className="hidden lg:inline">{n.label}</span>
                </Link>
              );
            })}
            <Link
              to="/contact"
              className="ml-2 inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground shadow-sm hover:brightness-95 transition"
            >
              <span className="hidden lg:inline">Consult</span>
              <ArrowRight size={16} strokeWidth={2.5} />
            </Link>
          </nav>

          {/* Mobile toggle — lucide icon */}
          <button
            onClick={() => setOpen((o) => !o)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border text-foreground hover:bg-secondary transition"
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu — icon + label rows */}
        {open && (
          <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-lg">
            <nav className="flex flex-col px-4 py-3 gap-1">
              {nav.map((n) => {
                const Icon = n.icon;
                return (
                  <Link
                    key={n.to}
                    to={n.to}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-foreground hover:bg-secondary transition"
                  >
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-secondary">
                      <Icon size={16} className="text-accent" strokeWidth={2} />
                    </span>
                    {n.label}
                  </Link>
                );
              })}
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="mt-1 flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground"
              >
                <Mail size={16} />
                Consult Us
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}

