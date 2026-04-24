import { Flag, Globe2, Network, Rocket } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

const phases = [
  {
    icon: Flag,
    phase: "Phase 1",
    code: "01",
    title: "Foundation",
    status: "Completed",
    items: [
      "Smart contract development and internal testing",
      "Branding, identity, and whitepaper publication",
      "Early community building on X and Telegram",
      "Website launch and initial trust messaging",
    ],
  },
  {
    icon: Rocket,
    phase: "Phase 2",
    code: "02",
    title: "Launch",
    status: "In progress",
    items: [
      "Public DEX listing preparation",
      "Smart contract security audit",
      "AMA sessions and coordinated marketing rollout",
      "Influencer and community partnerships",
    ],
  },
  {
    icon: Globe2,
    phase: "Phase 3",
    code: "03",
    title: "Expansion",
    status: "Queued",
    items: [
      "Staking platform release",
      "CEX listing outreach",
      "Strategic ecosystem partnerships",
      "Global community scaling programs",
    ],
  },
  {
    icon: Network,
    phase: "Phase 4",
    code: "04",
    title: "Ecosystem",
    status: "Vision",
    items: [
      "VIAN launchpad rollout",
      "Mobile wallet and dApp experience",
      "Cross-chain bridges",
      "DAO-oriented governance transition",
    ],
  },
];

const statusClasses: Record<string, string> = {
  Completed: "border-emerald-400/30 bg-emerald-400/8 text-emerald-300",
  "In progress": "border-primary/30 bg-primary/8 text-primary",
  Queued: "border-sky-400/25 bg-sky-400/8 text-sky-300",
  Vision: "border-border bg-background/25 text-muted-foreground",
};

const Roadmap = () => {
  return (
    <SiteLayout>
      <section className="container py-16 md:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Roadmap"
            title="A roadmap that feels like forward motion"
            subtitle="Instead of identical roadmap cards, the new layout emphasizes sequence, readiness, and execution momentum so the project feels more active and credible."
          />
        </Reveal>

        <div className="relative mt-16 space-y-6">
          <div className="absolute left-5 top-0 hidden h-full w-px bg-gradient-to-b from-primary/0 via-primary/40 to-primary/0 md:block" />
          {phases.map((phase, index) => (
            <Reveal key={phase.phase} delay={index * 100}>
              <div className="grid gap-5 md:grid-cols-[auto_1fr] md:gap-8">
                <div className="hidden md:flex md:flex-col md:items-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/20 bg-gradient-gold shadow-gold">
                    <phase.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                </div>
                <div className="panel rounded-[1.75rem] p-6 md:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border/60 pb-5">
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/20 bg-gradient-gold shadow-gold md:hidden">
                        <phase.icon className="h-6 w-6 text-primary-foreground" />
                      </div>
                      <div>
                        <div className="text-[11px] uppercase tracking-[0.24em] text-primary">{phase.phase}</div>
                        <h3 className="mt-2 font-display text-3xl font-semibold">{phase.title}</h3>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-display text-4xl font-bold text-gradient-gold">{phase.code}</div>
                      <span className={`mt-2 inline-flex rounded-full border px-3 py-1 text-xs uppercase tracking-[0.18em] ${statusClasses[phase.status]}`}>
                        {phase.status}
                      </span>
                    </div>
                  </div>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {phase.items.map((item) => (
                      <div key={item} className="rounded-2xl border border-border/60 bg-background/30 p-4 text-sm leading-relaxed text-muted-foreground">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
};

export default Roadmap;
