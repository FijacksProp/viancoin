import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Globe2,
  HardHat,
  Landmark,
  Network,
  Orbit,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { DonutChart } from "@/components/DonutChart";
import logo from "@/assets/vian-logo.png";

const heroStats = [
  { label: "Countries", value: "18+", detail: "active footprint" },
  { label: "Verticals", value: "6", detail: "diversified sectors" },
  { label: "Projects", value: "120+", detail: "delivered & active" },
  { label: "Partners", value: "90+", detail: "global network" },
];

const trustModules = [
  { icon: HardHat, title: "Construction Excellence", desc: "High-standard execution in civil, commercial, and infrastructure development programs." },
  { icon: Landmark, title: "Real Estate Value", desc: "Residential, mixed-use, and commercial assets built for durable long-term growth." },
  { icon: Globe2, title: "Global Diversification", desc: "Multi-sector expansion strategy designed for resilience across regional markets." },
];

const features = [
  { icon: Network, title: "Integrated operating model", desc: "Construction, real estate, and strategic services are coordinated through one execution framework." },
  { icon: Building2, title: "Portfolio-led growth", desc: "Balanced investments across core and emerging verticals to reduce concentration risk." },
  { icon: TrendingUp, title: "Performance visibility", desc: "Clear milestones and governance reporting keep stakeholders aligned from planning to delivery." },
];

const phases = [
  { phase: "01", title: "Foundation", status: "Completed", items: ["Core company setup", "Initial flagship developments", "Partner ecosystem"] },
  { phase: "02", title: "Scale", status: "In progress", items: ["Cross-border projects", "Real estate pipeline", "Operational technology"] },
  { phase: "03", title: "Diversify", status: "Queued", items: ["New sector entries", "Strategic alliances", "Capital optimization"] },
  { phase: "04", title: "Global Leadership", status: "Vision", items: ["Regional HQ hubs", "Institutional partnerships", "Multi-market brand expansion"] },
];

const donutData = [
  { label: "Construction", value: 30, color: "hsl(42 84% 60%)" },
  { label: "Real Estate", value: 25, color: "hsl(30 78% 48%)" },
  { label: "Infrastructure", value: 15, color: "hsl(46 98% 72%)" },
  { label: "Facility Services", value: 10, color: "hsl(190 72% 52%)" },
  { label: "Advisory", value: 10, color: "hsl(52 88% 66%)" },
  { label: "Emerging Ventures", value: 10, color: "hsl(38 70% 40%)" },
];

const Home = () => {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden pb-16 pt-6 md:pb-24 md:pt-14">
        <div className="container grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <div className="max-w-2xl">
              <div className="kicker">
                <span className="h-2 w-2 rounded-full bg-primary shadow-glow" />
                Global diversified enterprise
              </div>
              <h1 className="mt-6 font-display text-4xl font-bold leading-[1] tracking-[-0.05em] sm:text-5xl md:text-7xl">
                Building value across
                <span className="block text-gradient-gold">construction, real estate, and beyond</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                VIAN GROUP is positioned as a multi-sector company with global ambition—combining construction delivery, real estate development, infrastructure capability, and diversified strategic growth.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button asChild size="lg" className="rounded-full bg-gradient-gold px-7 font-semibold text-primary-foreground shadow-gold hover:opacity-90">
                  <Link to="/ecosystem">
                    Explore sectors <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full border-primary/35 bg-background/30 hover:bg-primary/10">
                  <Link to="/whitepaper">Read company profile</Link>
                </Button>
              </div>

              <div className="mobile-scroll-row mt-10">
                {heroStats.map((stat, index) => (
                  <Reveal key={stat.label} delay={index * 80} className="mobile-scroll-item">
                    <div className="glass h-full rounded-2xl p-4">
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
                  <div className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground">Company frame</div>
                  <div className="mt-2 font-display text-2xl font-semibold">VIAN global identity</div>
                </div>
                <div className="rounded-full border border-primary/30 bg-primary/8 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Expanding
                </div>
              </div>

              <div className="mt-6 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
                <div className="data-grid rounded-[1.5rem] border border-border/60 p-5">
                  <div className="flex items-center justify-between">
                    <div className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Enterprise core</div>
                    <BadgeCheck className="h-4 w-4 text-accent" />
                  </div>
                  <div className="mt-8 flex justify-center">
                    <div className="relative">
                      <div className="absolute inset-0 rounded-full bg-gradient-gold opacity-25 blur-3xl" />
                      <div className="relative rounded-full border border-primary/20 bg-background/70 p-6">
                        <img src={logo} alt="VIAN logo" className="h-28 w-28 drop-shadow-[0_0_36px_hsl(42_84%_60%/0.55)] sm:h-40 sm:w-40" />
                      </div>
                    </div>
                  </div>
                  <div className="mt-8 grid grid-cols-2 gap-3 text-sm">
                    {[
                      ["Brand", "VIAN GROUP"],
                      ["Coverage", "Global"],
                      ["Core", "Build + Realty"],
                      ["Model", "Diversified"],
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
                      Group direction
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      The new direction positions VIAN as a high-standard business group, combining core sectors with future-facing diversification across markets.
                    </p>
                  </div>
                  <div className="glass rounded-[1.5rem] p-5">
                    <div className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Value stack</div>
                    <div className="mt-4 space-y-5">
                      {[
                        ["Operational strength", "Disciplined delivery practices across engineering, development, and execution teams."],
                        ["Portfolio balance", "Capital and project planning distributed across multiple verticals for stability."],
                        ["Global growth", "Roadmap and partnerships structured for international expansion and institutional credibility."],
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
                      <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Presence</div>
                      <div className="mt-2 font-display text-2xl">Multi-region</div>
                    </div>
                    <div className="rounded-2xl border border-border/60 bg-background/45 p-4">
                      <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Positioning</div>
                      <div className="mt-2 font-display text-2xl">Top-tier</div>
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
          {["construction", "real estate", "infrastructure", "facility services", "advisory", "global expansion"].map((item) => (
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
            eyebrow="Core strengths"
            title="A diversified company model that scales with confidence"
            subtitle="VIAN now presents a broader business narrative that connects construction and real estate with a wider multi-sector strategy."
          />
          <div className="mobile-scroll-row mt-14 lg:grid lg:grid-cols-3">
            {trustModules.map((item, index) => (
              <Reveal key={item.title} delay={index * 90} className="mobile-scroll-item lg:min-w-0">
                <div className="panel h-full rounded-[1.75rem] p-7 hover-lift">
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
            <div className="panel rounded-[2rem] p-4 sm:p-6">
              <DonutChart data={donutData} size={290} />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <SectionHeading
              eyebrow="Business mix"
              title="Portfolio distribution presented with clear strategic balance"
              subtitle="A diversified allocation model across core and emerging businesses helps VIAN grow sustainably."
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
                View portfolio breakdown <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container">
          <SectionHeading
            eyebrow="Enterprise value"
            title="Why VIAN is built for long-term global relevance"
            subtitle="Each capability supports a wider strategy focused on quality delivery, resilient growth, and international competitiveness."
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
            eyebrow="Growth plan"
            title="Execution roadmap with visible momentum"
            subtitle="From core market leadership to diversified global expansion, each stage is designed for measurable progress."
          />
          <div className="mobile-scroll-row mt-14 xl:grid xl:grid-cols-4">
            {phases.map((phase, index) => (
              <Reveal key={phase.phase} delay={index * 90} className="mobile-scroll-item xl:min-w-0">
                <div className="panel h-full rounded-[1.75rem] p-6 hover-lift">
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
                Open full growth plan <ArrowRight className="ml-2 h-4 w-4" />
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
                  <div className="kicker">Partnership signal</div>
                  <h2 className="mt-5 max-w-2xl font-display text-3xl font-bold tracking-[-0.04em] md:text-5xl">
                    Let’s build globally with a company designed for diverse opportunity.
                  </h2>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
                    VIAN GROUP welcomes strategic partners, investors, and enterprise collaborators seeking scalable projects across construction, real estate, and multi-sector growth.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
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
