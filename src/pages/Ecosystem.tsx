import { Building2, Cog, Globe2, Landmark, Rocket, Shield, Smartphone, Zap } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

const products = [
  {
    icon: Building2,
    status: "Core business",
    title: "Construction delivery",
    desc: "End-to-end project execution across residential, commercial, and large-scale infrastructure environments.",
    features: ["Engineering precision", "Project management", "Quality assurance"],
  },
  {
    icon: Landmark,
    status: "Core business",
    title: "Real estate development",
    desc: "Strategic property development model focused on durable value and institutional-grade project standards.",
    features: ["Residential assets", "Commercial assets", "Mixed-use planning"],
  },
  {
    icon: Globe2,
    status: "Active focus",
    title: "Global expansion",
    desc: "Expansion strategy built around international partnerships, regional operating hubs, and cross-market growth.",
    features: ["Market entry strategy", "Partner network", "Cross-border delivery"],
  },
  {
    icon: Smartphone,
    status: "Future release",
    title: "Digital services",
    desc: "Technology-enabled operations and customer touchpoints designed to modernize enterprise execution.",
    features: ["Client portals", "Progress tracking", "Data insights"],
  },
];

const mechanics = [
  { icon: Rocket, title: "Execution velocity", desc: "A delivery model designed to move projects from planning to completion with clear milestones." },
  { icon: Cog, title: "Operational systems", desc: "Repeatable frameworks that improve efficiency, cost control, and quality consistency." },
  { icon: Shield, title: "Risk governance", desc: "Governance and compliance practices that support enterprise reliability across sectors." },
  { icon: Zap, title: "Innovation layer", desc: "Selective adoption of modern workflows and technologies to sustain long-term competitiveness." },
];

const Ecosystem = () => {
  return (
    <SiteLayout>
      <section className="container py-16 md:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Sectors"
            title="A business ecosystem built around diversification and global scale"
            subtitle="VIAN combines construction and real estate with expansion-ready capabilities that support long-term enterprise resilience."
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
          <SectionHeading eyebrow="Execution model" title="Operational layers behind VIAN's diversified growth" />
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
