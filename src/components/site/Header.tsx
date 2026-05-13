import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Phone, Calendar } from "lucide-react";
import logo from "@/assets/logo.png";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/departments", label: "Departments" },
  { to: "/services/inpatient", label: "Inpatient" },
  { to: "/services/outpatient", label: "Outpatient" },
  { to: "/services/surgery", label: "Surgery" },
  { to: "/services/laboratory", label: "Lab & Diagnostics" },
  { to: "/doctors", label: "Doctors" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 glass">
      <div className="bg-primary text-primary-foreground text-xs">
        <div className="mx-auto max-w-7xl container-px flex flex-wrap items-center justify-between gap-2 py-2">
          <span className="opacity-90">Open 24/7 · Faith-Based Mission Healthcare - Matiri</span>
          <div className="flex items-center gap-4">
            <a href="tel:+255000000000" className="inline-flex items-center gap-1.5 hover:opacity-80">
              <Phone className="size-3.5" /> Emergency: +255 070 000 123
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl container-px flex items-center justify-between py-3">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="St Orsola Hospital logo" className="size-10" width={40} height={40} />
          <div className="leading-tight">
            <div className="font-display text-base font-bold text-foreground">St Orsola Hospital</div>
            <div className="text-[11px] uppercase tracking-widest text-muted-foreground">Matiri · Mission Healthcare</div>
          </div>
        </Link>

        <nav className="hidden xl:flex items-center gap-1">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              activeProps={{ className: "text-primary bg-primary/10" }}
              className="px-3 py-2 rounded-md text-sm font-medium text-foreground/80 hover:text-primary hover:bg-primary/5 transition-colors"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <Link
            to="/appointment"
            className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold shadow-soft hover:bg-primary-glow transition-colors"
          >
            <Calendar className="size-4" /> Book Appointment
          </Link>
        </div>

        <button
          className="xl:hidden p-2 rounded-md hover:bg-muted"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="xl:hidden border-t border-border bg-background">
          <div className="mx-auto max-w-7xl container-px py-3 flex flex-col">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: n.to === "/" }}
                activeProps={{ className: "text-primary" }}
                className="py-2.5 text-sm font-medium text-foreground/80 border-b border-border last:border-0"
              >
                {n.label}
              </Link>
            ))}
            <Link
              to="/appointment"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-4 py-2.5 text-sm font-semibold"
            >
              <Calendar className="size-4" /> Book Appointment
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
