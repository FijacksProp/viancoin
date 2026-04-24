import { Link } from "react-router-dom";
import { Twitter, Send, MessageCircle, Mail } from "lucide-react";
import logo from "@/assets/vian-logo.png";

export const Footer = () => {
  return (
    <footer className="relative mt-24 border-t border-border/60">
      <div className="container pb-14 pt-10">
        <div className="panel rounded-[2rem] px-6 py-8 md:px-10 md:py-10">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="md:col-span-2">
              <span className="kicker">Protocol relay</span>
              <Link to="/" className="mt-5 flex items-center gap-3">
                <div className="rounded-2xl border border-primary/25 bg-background/70 p-2 shadow-gold">
                  <img src={logo} alt="VIAN COIN" className="h-8 w-8" />
                </div>
                <span className="font-display text-lg font-bold">
                  VIAN<span className="text-gradient-gold"> COIN</span>
                </span>
              </Link>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
                A BNB Chain asset built to combine disciplined token mechanics, transparent treasury controls, and an ecosystem roadmap with real utility.
              </p>
              <div className="mt-6 grid max-w-lg grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                {[
                  ["Chain", "BNB"],
                  ["Standard", "BEP-20"],
                  ["Supply", "1B"],
                  ["Status", "Building"],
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
              <h4 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">Navigation</h4>
              <ul className="mt-4 space-y-2 text-sm">
                <li><Link to="/about" className="transition-colors hover:text-primary">About</Link></li>
                <li><Link to="/tokenomics" className="transition-colors hover:text-primary">Tokenomics</Link></li>
                <li><Link to="/ecosystem" className="transition-colors hover:text-primary">Ecosystem</Link></li>
                <li><Link to="/roadmap" className="transition-colors hover:text-primary">Roadmap</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">Trust Layer</h4>
              <ul className="mt-4 space-y-2 text-sm">
                <li><Link to="/whitepaper" className="transition-colors hover:text-primary">Whitepaper</Link></li>
                <li><Link to="/security" className="transition-colors hover:text-primary">Security</Link></li>
                <li><Link to="/contact" className="transition-colors hover:text-primary">Contact</Link></li>
                <li><a href="https://x.com/vbfcrb" target="_blank" rel="noreferrer" className="transition-colors hover:text-primary">Community</a></li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-border/60 pt-5 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} VIAN COIN. All rights reserved.</p>
            <p className="max-w-2xl md:text-right">
              Crypto assets are volatile. Verify contract details through official VIAN channels and do your own research before participating.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
