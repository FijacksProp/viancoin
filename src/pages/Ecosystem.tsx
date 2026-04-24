import { Coins, Droplets, Layers, Repeat, Rocket, Shield, Smartphone, Zap } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

const products = [
  {
    icon: Coins,
    status: "In development",
    title: "VIAN staking platform",
    desc: "A staking surface for passive rewards that reinforces long-term holding and ecosystem participation.",
    features: ["Flexible and locked tiers", "Reward visibility", "On-chain clarity"],
  },
  {
    icon: Rocket,
    status: "Planned",
    title: "VIAN launchpad",
    desc: "A future launchpad model designed to make VIAN more than a token by connecting it to curated project access.",
    features: ["Holder allocations", "Project filtering", "Structured vesting"],
  },
  {
    icon: Layers,
    status: "Active focus",
    title: "Ecosystem expansion",
    desc: "Ongoing development toward integrations, community growth, and product infrastructure across the VIAN brand.",
    features: ["Partnership readiness", "Product iteration", "Broader token utility"],
  },
  {
    icon: Smartphone,
    status: "Future release",
    title: "Mobile app",
    desc: "A wallet and ecosystem companion intended to make participation more accessible for mainstream users.",
    features: ["Non-custodial wallet", "One-tap staking", "Bridge access"],
  },
];

const mechanics = [
  { icon: Droplets, title: "Auto liquidity", desc: "A liquidity support layer designed to improve market depth and trading resilience over time." },
  { icon: Repeat, title: "Buyback and burn", desc: "A mechanism for adding price-defense logic and long-term supply pressure." },
  { icon: Shield, title: "Anti-whale", desc: "Structured limits that help prevent outsized control by a single wallet during early stages." },
  { icon: Zap, title: "Anti-bot shield", desc: "Launch protections aimed at reducing sniper behavior and improving fairness at entry." },
];

const Ecosystem = () => {
  return (
    <SiteLayout>
      <section className="container py-16 md:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Ecosystem"
            title="Utility paths that make VIAN feel larger than a token launch"
            subtitle="This page now frames VIAN as an ecosystem in motion, with product tracks and protocol mechanics that support a more believable long-term narrative."
          />
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {products.map((product, index) => (
            <Reveal key={product.title} delay={index * 90}>
              <div className="panel rounded-[1.75rem] p-7 hover-lift">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-gold shadow-gold">
                    <product.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <span className="rounded-full border border-primary/20 bg-primary/8 px-3 py-1 text-xs uppercase tracking-[0.18em] text-primary">
                    {product.status}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold">{product.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{product.desc}</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {product.features.map((feature) => (
                    <div key={feature} className="rounded-2xl border border-border/60 bg-background/30 px-3 py-3 text-sm text-muted-foreground">
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-24">
          <SectionHeading eyebrow="Core mechanics" title="Operational layers behind the VIAN economy" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {mechanics.map((mechanic, index) => (
              <Reveal key={mechanic.title} delay={index * 80}>
                <div className="glass rounded-[1.75rem] p-7 hover-lift">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10">
                      <mechanic.icon className="h-5 w-5 text-primary" />
                    </div>
                    <h4 className="font-display text-xl font-semibold">{mechanic.title}</h4>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{mechanic.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default Ecosystem;
