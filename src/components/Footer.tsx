import { Link } from "react-router-dom";
import { Twitter, Send, MessageCircle, Mail } from "lucide-react";
import logo from "@/assets/vian-logo.png";

export const Footer = () => {
  return (
    <footer className="relative mt-24 border-t border-border/60 pb-24 md:pb-0">
      <div className="container pb-14 pt-10">
        <div className="panel rounded-[2rem] px-6 py-8 md:px-10 md:py-10">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="md:col-span-2">
              <span className="kicker">Global presence</span>
              <Link to="/" className="mt-5 flex items-center gap-3">
                <div className="rounded-2xl border border-primary/25 bg-background/70 p-2 shadow-gold">
                  <img src={logo} alt="VIAN GROUP" className="h-8 w-8" />
                </div>
                <span className="font-display text-lg font-bold">
                  VIAN<span className="text-gradient-gold"> GROUP</span>
                </span>
              </Link>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
                VIAN is a diversified enterprise spanning construction, real estate, infrastructure services, and strategic growth ventures across regional and global markets.
              </p>
              <div className="mt-6 grid max-w-lg grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                {[
                  ["Markets", "Global"],
                  ["Core", "Build + Realty"],
                  ["Sectors", "6+"],
                  ["Status", "Expanding"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-2xl border border-border/70 bg-background/35 p-3">
                    <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{label}</div>
                    <div className="mt-1 font-display text-lg">{value}</div>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-center gap-3">
                <a href="https://x.com/vbfcrb" target="_blank" rel="noreferrer" className="rounded-full border border-border p-2 transition-colors hover:border-primary/50 hover:text-primary" aria-label="X / Twitter">
                  <Twitter size={16} />
                </a>
                <a href="#" className="rounded-full border border-border p-2 transition-colors hover:border-primary/50 hover:text-primary" aria-label="Telegram">
                  <Send size={16} />
                </a>
                <a href="#" className="rounded-full border border-border p-2 transition-colors hover:border-primary/50 hover:text-primary" aria-label="Discord">
                  <MessageCircle size={16} />
                </a>
                <a href="mailto:hello@viancoin.io" className="rounded-full border border-border p-2 transition-colors hover:border-primary/50 hover:text-primary" aria-label="Email">
                  <Mail size={16} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">Company</h4>
              <ul className="mt-4 space-y-2 text-sm">
                <li><Link to="/about" className="transition-colors hover:text-primary">About</Link></li>
                <li><Link to="/tokenomics" className="transition-colors hover:text-primary">Portfolio</Link></li>
                <li><Link to="/ecosystem" className="transition-colors hover:text-primary">Sectors</Link></li>
                <li><Link to="/roadmap" className="transition-colors hover:text-primary">Growth Plan</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">Trust & Contact</h4>
              <ul className="mt-4 space-y-2 text-sm">
                <li><Link to="/whitepaper" className="transition-colors hover:text-primary">Company Profile</Link></li>
                <li><Link to="/security" className="transition-colors hover:text-primary">Governance</Link></li>
                <li><Link to="/contact" className="transition-colors hover:text-primary">Contact</Link></li>
                <li><a href="https://x.com/vbfcrb" target="_blank" rel="noreferrer" className="transition-colors hover:text-primary">Community</a></li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-border/60 pt-5 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} VIAN GROUP. All rights reserved.</p>
            <p className="max-w-2xl md:text-right">
              We combine construction excellence, real estate value creation, and multi-sector expansion with transparent execution standards.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
