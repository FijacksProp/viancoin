import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Activity, Menu, X } from "lucide-react";
import logo from "@/assets/vian-logo.png";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/tokenomics", label: "Portfolio" },
  { to: "/ecosystem", label: "Sectors" },
  { to: "/roadmap", label: "Growth Plan" },
  { to: "/security", label: "Governance" },
  { to: "/whitepaper", label: "Company Profile" },
  { to: "/contact", label: "Contact" },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    document.body.style.overflow = "";
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled ? "glass-strong border-b border-border/60 shadow-elegant" : "bg-transparent"
        )}
      >
        <nav className="container flex h-16 items-center justify-between md:h-20">
          <Link to="/" className="group flex items-center gap-3">
            <div className="relative rounded-2xl border border-primary/25 bg-background/70 p-2 shadow-gold">
              <img src={logo} alt="VIAN GROUP" className="h-8 w-8 drop-shadow-[0_0_12px_hsl(42_84%_60%/0.6)] transition-transform group-hover:rotate-6" />
            </div>
            <div>
              <span className="block font-display text-lg font-bold tracking-tight">
                VIAN<span className="text-gradient-gold"> GROUP</span>
              </span>
              <span className="hidden items-center gap-1.5 text-[11px] uppercase tracking-[0.24em] text-muted-foreground sm:flex">
                <Activity className="h-3 w-3 text-accent" />
                Global diversified enterprise
              </span>
            </div>
          </Link>

          <div className="hidden items-center gap-1 rounded-full border border-border/70 bg-background/55 px-2 py-1 backdrop-blur lg:flex">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "rounded-full px-3 py-2 text-sm font-medium transition-colors",
                    isActive ? "bg-primary/12 text-primary" : "text-muted-foreground hover:text-foreground"
                  )
                }
              >
                {l.label}
              </NavLink>
            ))}
          </div>

          <div className="hidden lg:block">
            <Button asChild className="rounded-full bg-gradient-gold px-6 font-semibold text-primary-foreground shadow-gold hover:opacity-90">
              <Link to="/contact">Book Consultation</Link>
            </Button>
          </div>

          <button
            className="rounded-xl border border-border/60 bg-background/55 p-2 text-foreground lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            className="absolute inset-0 bg-black/55 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-label="Close navigation menu"
          />
          <div className="absolute inset-x-4 top-20 rounded-3xl border border-border/70 bg-background/95 p-5 shadow-elegant">
            <div className="max-h-[70vh] space-y-1 overflow-y-auto pr-1">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === "/"}
                  className={({ isActive }) =>
                    cn(
                      "block rounded-2xl px-4 py-3 text-base font-medium",
                      isActive ? "bg-primary/12 text-primary" : "text-foreground hover:bg-secondary/70"
                    )
                  }
                >
                  {l.label}
                </NavLink>
              ))}
            </div>
            <Button asChild className="mt-4 w-full rounded-full bg-gradient-gold font-semibold text-primary-foreground">
              <Link to="/contact">Book Consultation</Link>
            </Button>
          </div>
        </div>
      )}
    </>
  );
};
