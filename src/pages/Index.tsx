import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  CandlestickChart,
  Coins,
  Cpu,
  Lock,
  Network,
  Orbit,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { DonutChart } from "@/components/DonutChart";
import logo from "@/assets/vian-logo.png";

const heroStats = [
  { label: "Supply", value: "1B", detail: "fixed issuance" },
  { label: "Chain", value: "BNB", detail: "BEP-20 standard" },
  { label: "Buy Tax", value: "5%", detail: "liquidity + growth" },
  { label: "Sell Tax", value: "7%", detail: "defense + treasury" },
];

const trustModules = [
  { icon: ShieldCheck, title: "Launch Defense", desc: "Anti-bot and anti-whale rules protect the market from distorted starts." },
  { icon: Lock, title: "Treasury Discipline", desc: "Multi-sig treasury planning keeps major decisions transparent and controlled." },
  { icon: CandlestickChart, title: "Liquidity Logic", desc: "Auto-liquidity and buyback mechanics are designed to strengthen market structure." },
];

const features = [
  { icon: Coins, title: "Holder-first token design", desc: "Mechanics tuned for depth, discipline, and long-term participation rather than hype-only launches." },
  { icon: Network, title: "Crypto-native ecosystem path", desc: "A roadmap built around staking, launchpad infrastructure, and broader DeFi utility." },
  { icon: Cpu, title: "Operational transparency", desc: "Security, tokenomics, and governance messaging are surfaced like protocol data, not hidden in marketing copy." },
];

const phases = [
  { phase: "01", title: "Foundation", status: "Completed", items: ["Smart contract build", "Brand and whitepaper", "Core community"] },
  { phase: "02", title: "Launch", status: "In progress", items: ["DEX listing prep", "Security audit", "Marketing rollout"] },
  { phase: "03", title: "Expansion", status: "Queued", items: ["Staking release", "Partnership pipeline", "Exchange outreach"] },
  { phase: "04", title: "Ecosystem", status: "Vision", items: ["Launchpad", "Mobile app", "Cross-chain utility"] },
];

const donutData = [
  { label: "Liquidity", value: 20, color: "hsl(42 84% 60%)" },
  { label: "Burn", value: 20, color: "hsl(30 78% 48%)" },
  { label: "Team", value: 10, color: "hsl(46 98% 72%)" },
  { label: "Marketing", value: 10, color: "hsl(190 72% 52%)" },
  { label: "Development", value: 20, color: "hsl(52 88% 66%)" },
  { label: "Staking Rewards", value: 20, color: "hsl(38 70% 40%)" },
];

const Home = () => {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden pb-16 pt-8 md:pb-24 md:pt-14">
        <div className="container grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <div className="max-w-2xl">
              <div className="kicker">
                <span className="h-2 w-2 rounded-full bg-primary shadow-glow" />
                BNB chain asset layer
              </div>
              <h1 className="mt-6 font-display text-5xl font-bold leading-[0.98] tracking-[-0.05em] sm:text-6xl md:text-7xl">
                A sharper identity for
                <span className="block text-gradient-gold">the VIAN economy</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                VIAN COIN is being positioned as a disciplined crypto brand, with cleaner trust signals, stronger market language, and an interface that looks closer to a protocol dashboard than a template landing page.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg" className="rounded-full bg-gradient-gold px-7 font-semibold text-primary-foreground shadow-gold hover:opacity-90">
                  <Link to="/tokenomics">
                    Explore tokenomics <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full border-primary/35 bg-background/30 hover:bg-primary/10">
                  <Link to="/whitepaper">Read whitepaper</Link>
                </Button>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {heroStats.map((stat, index) => (
                  <Reveal key={stat.label} delay={index * 80}>
                    <div className="glass rounded-2xl p-4">
                      <div className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">{stat.label}</div>
                      <div className="mt-2 font-display text-3xl font-bold text-gradient-gold">{stat.value}</div>
                      <div className="text-xs text-muted-foreground">{stat.detail}</div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="panel scanline rounded-[2rem] p-5 sm:p-7">
              <div className="flex items-center justify-between border-b border-border/60 pb-4">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground">Protocol frame</div>
                  <div className="mt-2 font-display text-2xl font-semibold">VIAN market identity</div>
                </div>
                <div className="rounded-full border border-primary/30 bg-primary/8 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Building
                </div>
              </div>

              <div className="mt-6 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
                <div className="data-grid rounded-[1.5rem] border border-border/60 p-5">
                  <div className="flex items-center justify-between">
                    <div className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Token core</div>
                    <BadgeCheck className="h-4 w-4 text-accent" />
                  </div>
                  <div className="mt-8 flex justify-center">
                    <div className="relative">
                      <div className="absolute inset-0 rounded-full bg-gradient-gold opacity-25 blur-3xl" />
                      <div className="relative rounded-full border border-primary/20 bg-background/70 p-6">
                        <img src={logo} alt="VIAN logo" className="h-32 w-32 drop-shadow-[0_0_36px_hsl(42_84%_60%/0.55)] sm:h-40 sm:w-40" />
                      </div>
                    </div>
                  </div>
                  <div className="mt-8 grid grid-cols-2 gap-3 text-sm">
                    {[
                      ["Symbol", "VIAN"],
                      ["Network", "BNB Chain"],
                      ["Type", "BEP-20"],
                      ["Treasury", "Multi-sig"],
                    ].map(([label, value]) => (
                      <div key={label} className="rounded-2xl border border-border/60 bg-background/40 p-3">
                        <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">{label}</div>
                        <div className="mt-1 font-medium">{value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="rounded-[1.5rem] border border-primary/20 bg-primary/7 p-5">
                    <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                      <Orbit className="h-4 w-4" />
                      Brand direction
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      The new interface leans into chain data, token mechanics, and trust-oriented presentation so VIAN feels like an active crypto product rather than a generic SaaS landing page.
                    </p>
                  </div>
                  <div className="glass rounded-[1.5rem] p-5">
                    <div className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Signal stack</div>
                    <div className="mt-4 space-y-5">
                      {[
                        ["Launch protection", "Anti-bot and anti-whale layers configured for fairer early market behavior."],
                        ["Liquidity support", "Token tax design allocates toward depth, buyback logic, and project growth."],
                        ["Roadmap credibility", "Pages now emphasize execution phases and utility expansion instead of only slogans."],
                      ].map(([title, text]) => (
                        <div key={title} className="token-line pb-4 last:pb-0 last:after:hidden">
                          <div className="font-display text-lg">{title}</div>
                          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-border/60 bg-background/45 p-4">
                      <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Community</div>
                      <div className="mt-2 font-display text-2xl">Global</div>
                    </div>
                    <div className="rounded-2xl border border-border/60 bg-background/45 p-4">
                      <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Narrative</div>
                      <div className="mt-2 font-display text-2xl">Trust-led</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-border/40 bg-background/45 py-5">
        <div className="container flex flex-wrap items-center justify-center gap-3 text-xs uppercase tracking-[0.24em] text-muted-foreground sm:gap-5">
          {["BNB smart chain", "anti-bot shield", "auto liquidity", "buyback protocol", "multi-sig treasury", "staking roadmap"].map((item) => (
            <span key={item} className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/40 px-3 py-1.5">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container">
          <SectionHeading
            eyebrow="Trust surface"
            title="Crypto-native signals that make the project feel real"
            subtitle="The site now leads with protocol cues, execution language, and functional market framing instead of a stack of interchangeable promo cards."
          />
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {trustModules.map((item, index) => (
              <Reveal key={item.title} delay={index * 90}>
                <div className="panel rounded-[1.75rem] p-7 hover-lift">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-gold shadow-gold">
                    <item.icon className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="flex justify-center">
            <div className="panel rounded-[2rem] p-6">
              <DonutChart data={donutData} size={310} />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <SectionHeading
              eyebrow="Token mechanics"
              title="Supply distribution presented like a protocol module"
              subtitle="The tokenomics preview now works as a product surface, with stronger hierarchy and cleaner value signals."
              align="left"
            />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {donutData.map((item) => (
                <div key={item.label} className="glass rounded-2xl p-4">
                  <div className="flex items-center gap-3">
                    <span className="h-3 w-3 rounded-full" style={{ background: item.color }} />
                    <div className="font-medium">{item.label}</div>
                    <div className="ml-auto font-mono text-primary">{item.value}%</div>
                  </div>
                </div>
              ))}
            </div>
            <Button asChild variant="outline" className="mt-8 rounded-full border-primary/35 bg-background/30 hover:bg-primary/10">
              <Link to="/tokenomics">
                View full tokenomics <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container">
          <SectionHeading
            eyebrow="Value layer"
            title="A clearer story for why VIAN exists"
            subtitle="Each section now reinforces utility, governance discipline, and ecosystem intent so the UI supports the token narrative."
          />
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 100}>
                <div className="glass rounded-[1.75rem] p-7 hover-lift">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10">
                      <feature.icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="font-display text-xl font-semibold">{feature.title}</h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{feature.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container">
          <SectionHeading
            eyebrow="Roadmap preview"
            title="Execution presented with more momentum"
            subtitle="The roadmap shifts from repetitive cards into a more directional sequence with visible progress and stronger contrast."
          />
          <div className="mt-14 grid gap-5 xl:grid-cols-4">
            {phases.map((phase, index) => (
              <Reveal key={phase.phase} delay={index * 90}>
                <div className="panel rounded-[1.75rem] p-6 hover-lift">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.25em] text-primary">{phase.phase}</div>
                      <h3 className="mt-2 font-display text-2xl font-semibold">{phase.title}</h3>
                    </div>
                    <span className="rounded-full border border-primary/20 bg-primary/8 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-primary">
                      {phase.status}
                    </span>
                  </div>
                  <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
                    {phase.items.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button asChild variant="outline" className="rounded-full border-primary/35 bg-background/30 hover:bg-primary/10">
              <Link to="/roadmap">
                Open full roadmap <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="pb-20 pt-10 md:pb-28">
        <div className="container">
          <Reveal>
            <div className="panel rounded-[2rem] px-6 py-8 md:px-10 md:py-12">
              <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
                <div>
                  <div className="kicker">Community signal</div>
                  <h2 className="mt-5 max-w-2xl font-display text-4xl font-bold tracking-[-0.04em] md:text-5xl">
                    Make the brand feel like a live crypto network, not a static brochure.
                  </h2>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
                    The next step is tightening the content, community links, and launch proof points so every page reinforces trust, momentum, and ecosystem ambition.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button asChild size="lg" className="rounded-full bg-gradient-gold px-7 font-semibold text-primary-foreground shadow-gold">
                    <a href="https://x.com/vbfcrb" target="_blank" rel="noreferrer">Follow on X</a>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="rounded-full border-primary/35 bg-background/30 hover:bg-primary/10">
                    <Link to="/contact">Contact VIAN</Link>
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
};

export default Home;
