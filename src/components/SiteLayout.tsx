import { ReactNode, useEffect } from "react";
import { useLocation } from "react-router-dom";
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
    </div>
  );
};
