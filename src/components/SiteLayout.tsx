import { ReactNode, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Mail, MapPinned } from "lucide-react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ParticleNetwork } from "./ParticleNetwork";

export const SiteLayout = ({ children }: { children: ReactNode }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden">
      <ParticleNetwork />
      <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-0 h-72 bg-[radial-gradient(circle_at_top,hsl(42_84%_60%/0.18),transparent_60%)]" />
      <Navbar />
      <main className="relative z-10 flex-1 pt-20">{children}</main>
      <Footer />

      <div className="fixed inset-x-4 bottom-3 z-40 flex items-center gap-3 rounded-2xl border border-border/70 bg-background/90 p-2 shadow-elegant backdrop-blur md:hidden">
        <Link to="/contact" className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-gold px-3 py-2 text-sm font-semibold text-primary-foreground">
          <Mail className="h-4 w-4" /> Contact
        </Link>
        <Link to="/ecosystem" className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-border/70 bg-background/45 px-3 py-2 text-sm font-semibold">
          <MapPinned className="h-4 w-4 text-primary" /> Sectors
        </Link>
      </div>
    </div>
  );
};
