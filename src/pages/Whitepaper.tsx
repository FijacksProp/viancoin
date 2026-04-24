import { Download } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";

const sections = [
  { id: "overview", title: "1. Overview" },
  { id: "vision", title: "2. Vision & Mission" },
  { id: "tokenomics", title: "3. Tokenomics" },
  { id: "tax", title: "4. Tax System" },
  { id: "features", title: "5. Core Features" },
  { id: "ecosystem", title: "6. Ecosystem" },
  { id: "roadmap", title: "7. Roadmap" },
  { id: "security", title: "8. Security" },
  { id: "conclusion", title: "9. Conclusion" },
];

const Whitepaper = () => {
  return (
    <SiteLayout>
      <section className="container py-16 md:py-24">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto">
            <p className="inline-block text-xs uppercase tracking-[0.25em] font-semibold text-primary mb-3 px-3 py-1 rounded-full border border-primary/30 bg-primary/5">
              VIAN COIN · Whitepaper v1.0
            </p>
            <h1 className="font-display text-4xl md:text-6xl font-bold leading-tight">
              The <span className="text-gradient-gold">VIAN COIN</span> Whitepaper
            </h1>
            <p className="mt-5 text-lg text-muted-foreground">
              A complete technical and economic blueprint for VIAN COIN — the next-generation BEP-20
              digital asset for stable, transparent, and sustainable decentralized finance.
            </p>
            <Button asChild className="mt-7 bg-gradient-gold text-primary-foreground font-semibold shadow-gold">
              <a href="#overview"><Download className="mr-2 h-4 w-4" /> Read the Whitepaper</a>
            </Button>
          </div>
        </Reveal>

        <div className="mt-16 grid lg:grid-cols-[240px_1fr] gap-10">
          {/* TOC */}
          <aside className="hidden lg:block">
            <div className="sticky top-28 glass rounded-2xl p-5">
              <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-3">Contents</p>
              <ul className="space-y-2 text-sm">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="text-muted-foreground hover:text-primary transition-colors">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Content */}
          <article className="glass rounded-2xl p-6 md:p-10 space-y-10 leading-relaxed text-muted-foreground">
            <section id="overview">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">1. Overview</h2>
              <p className="mt-4">
                VIAN COIN is a blockchain-based digital asset designed to power a decentralized
                financial ecosystem that is stable, transparent, and sustainable. Built on the BNB
                Smart Chain (BEP-20), VIAN combines proven DeFi primitives with thoughtful
                tokenomics to deliver real, lasting value to its holders and ecosystem participants.
              </p>
            </section>

            <section id="vision">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">2. Vision & Mission</h2>
              <h3 className="mt-5 font-display text-xl font-semibold text-foreground">Vision</h3>
              <p className="mt-2">
                To become a global crypto ecosystem that delivers fast, secure, and inclusive
                financial access — empowering individuals everywhere to take control of their
                economic future.
              </p>
              <h3 className="mt-5 font-display text-xl font-semibold text-foreground">Mission</h3>
              <ul className="mt-3 space-y-2 list-disc pl-5">
                <li>Build a stable, transparent, and sustainable digital asset.</li>
                <li>Enable global access through accessible blockchain technology.</li>
                <li>Strengthen the community through decentralized governance.</li>
                <li>Drive innovation in DeFi, staking, payments, and real-world utility.</li>
              </ul>
            </section>

            <section id="tokenomics">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">3. Tokenomics</h2>
              <p className="mt-4">
                VIAN COIN has a fixed total supply of <span className="font-mono text-primary">1,000,000,000 $VIAN</span>,
                allocated to ensure long-term sustainability and ecosystem growth:
              </p>
              <ul className="mt-3 space-y-2 list-disc pl-5">
                <li><strong className="text-foreground">Liquidity Pool — 20%:</strong> Locked at launch for deep market depth.</li>
                <li><strong className="text-foreground">Burn — 20%:</strong> Removed from circulation as a deflationary mechanism.</li>
                <li><strong className="text-foreground">Team — 10%:</strong> Vested allocation aligned to long-term success.</li>
                <li><strong className="text-foreground">Marketing — 10%:</strong> Global brand growth and partnerships.</li>
                <li><strong className="text-foreground">Development — 20%:</strong> Funding ecosystem products and infrastructure.</li>
                <li><strong className="text-foreground">Staking Rewards — 20%:</strong> Sustainable rewards for stakers.</li>
              </ul>
            </section>

            <section id="tax">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">4. Tax System</h2>
              <p className="mt-4">
                Each transaction includes a small protocol fee that strengthens liquidity, supports
                buybacks, funds marketing, and sustains development.
              </p>
              <ul className="mt-3 space-y-2 list-disc pl-5">
                <li><strong className="text-foreground">Buy Tax — 5%</strong> (1% Liquidity · 1% Buyback · 2% Marketing · 1% Development)</li>
                <li><strong className="text-foreground">Sell Tax — 7%</strong> (2% Liquidity · 2% Buyback · 2% Marketing · 1% Development)</li>
              </ul>
            </section>

            <section id="features">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">5. Core Features</h2>
              <ul className="mt-3 space-y-2 list-disc pl-5">
                <li><strong className="text-foreground">Auto Liquidity:</strong> Pool grows organically with every transaction.</li>
                <li><strong className="text-foreground">Buyback & Burn:</strong> Protocol revenue defends price and reduces supply.</li>
                <li><strong className="text-foreground">Anti-Whale:</strong> Per-wallet caps protect the broader community.</li>
                <li><strong className="text-foreground">Anti-Bot:</strong> Snipe-resistant launch ensures fair distribution.</li>
                <li><strong className="text-foreground">Staking Rewards:</strong> Earn passive yield for supporting the network.</li>
                <li><strong className="text-foreground">Multi-Sig Treasury:</strong> All sensitive actions require multi-party approval.</li>
              </ul>
            </section>

            <section id="ecosystem">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">6. Ecosystem</h2>
              <p className="mt-4">
                The VIAN ecosystem extends beyond a token — it is a growing suite of products
                including a Staking Platform, Launchpad, Mobile App, and ongoing ecosystem
                development funded directly by the protocol.
              </p>
            </section>

            <section id="roadmap">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">7. Roadmap</h2>
              <ul className="mt-3 space-y-2 list-disc pl-5">
                <li><strong className="text-foreground">Phase 1 — Foundation:</strong> Smart contract, branding, whitepaper, community.</li>
                <li><strong className="text-foreground">Phase 2 — Launch:</strong> DEX listing, audit, AMAs, marketing.</li>
                <li><strong className="text-foreground">Phase 3 — Expansion:</strong> CEX listings, staking platform, partnerships.</li>
                <li><strong className="text-foreground">Phase 4 — Ecosystem:</strong> Launchpad, mobile app, cross-chain, DAO.</li>
              </ul>
            </section>

            <section id="security">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">8. Security</h2>
              <p className="mt-4">
                Security is foundational. VIAN COIN is built with audited smart contracts, locked
                initial liquidity, renounced ownership, and a multi-signature treasury — combined
                with on-chain transparency for every protocol action.
              </p>
            </section>

            <section id="conclusion">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">9. Conclusion</h2>
              <p className="mt-4">
                VIAN COIN is more than a token — it is a financial movement built for long-term
                holders, real-world users, and the next generation of decentralized finance. Join
                the community and help shape the future of digital value.
              </p>
            </section>
          </article>
        </div>
      </section>
    </SiteLayout>
  );
};

export default Whitepaper;
