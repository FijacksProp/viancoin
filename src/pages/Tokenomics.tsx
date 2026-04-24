import { useState } from "react";
import { ArrowUpRight, Check, Copy, ShieldCheck, Wallet } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { DonutChart } from "@/components/DonutChart";
import { toast } from "sonner";

const distribution = [
  { label: "Liquidity Pool", value: 20, color: "hsl(42 84% 60%)", desc: "Locked market depth to support early trading confidence and smoother price discovery." },
  { label: "Burn", value: 20, color: "hsl(30 78% 48%)", desc: "A launch burn allocation that supports a tighter and more scarcity-driven supply profile." },
  { label: "Team", value: 10, color: "hsl(46 98% 72%)", desc: "Reserved for long-term builders and structured to align the team with sustained execution." },
  { label: "Marketing", value: 10, color: "hsl(190 72% 52%)", desc: "Allocated to awareness, partnerships, and expansion of the VIAN brand footprint." },
  { label: "Development", value: 20, color: "hsl(52 88% 66%)", desc: "Funding for ecosystem infrastructure, product releases, and ongoing technical delivery." },
  { label: "Staking Rewards", value: 20, color: "hsl(38 70% 40%)", desc: "Dedicated reward emissions for staking participation and holder retention." },
];

const metrics = [
  { label: "Total Supply", value: "1,000,000,000" },
  { label: "Symbol", value: "$VIAN" },
  { label: "Network", value: "BNB Chain" },
  { label: "Decimals", value: "18" },
];

const taxCards = [
  {
    title: "Buy tax",
    total: "5%",
    items: [
      ["Auto liquidity", "1%"],
      ["Buyback and burn", "1%"],
      ["Marketing", "2%"],
      ["Development", "1%"],
    ],
  },
  {
    title: "Sell tax",
    total: "7%",
    items: [
      ["Auto liquidity", "2%"],
      ["Buyback and burn", "2%"],
      ["Marketing", "2%"],
      ["Development", "1%"],
    ],
  },
];

const Tokenomics = () => {
  const [copied, setCopied] = useState(false);
  const address = "TBA - Contract address will be revealed at launch";

  const copy = async () => {
    await navigator.clipboard.writeText(address);
    setCopied(true);
    toast.success("Contract text copied");
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <SiteLayout>
      <section className="container py-16 md:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Tokenomics"
            title="A cleaner economic dashboard for VIAN"
            subtitle="The tokenomics page now reads more like a protocol briefing, with better hierarchy for supply, fee flows, and launch-sensitive contract information."
          />
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric, index) => (
            <Reveal key={metric.label} delay={index * 80}>
              <div className="panel rounded-[1.5rem] p-5 text-center">
                <div className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">{metric.label}</div>
                <div className="mt-3 font-display text-2xl font-bold text-gradient-gold md:text-3xl">{metric.value}</div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal className="flex justify-center">
            <div className="panel rounded-[2rem] p-6">
              <DonutChart data={distribution} size={330} />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="panel rounded-[2rem] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-5">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Allocation matrix</div>
                  <h3 className="mt-2 font-display text-3xl font-semibold">Supply distribution</h3>
                </div>
                <span className="rounded-full border border-primary/20 bg-primary/8 px-3 py-1 text-xs uppercase tracking-[0.18em] text-primary">
                  Fixed 1B supply
                </span>
              </div>
              <div className="mt-6 space-y-3">
                {distribution.map((item) => (
                  <div key={item.label} className="rounded-2xl border border-border/60 bg-background/35 p-4">
                    <div className="flex items-center gap-3">
                      <span className="h-3 w-3 rounded-full" style={{ background: item.color }} />
                      <span className="font-medium">{item.label}</span>
                      <span className="ml-auto font-mono text-primary">{item.value}%</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-20">
          <SectionHeading
            eyebrow="Fee routing"
            title="Transaction taxes explained with stronger clarity"
            subtitle="Each fee bucket is surfaced as a funding route so users can immediately understand how the token intends to support liquidity, defense, and growth."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {taxCards.map((group, index) => (
              <Reveal key={group.title} delay={index * 100}>
                <div className="panel rounded-[1.75rem] p-7">
                  <div className="flex items-end justify-between gap-4 border-b border-border/60 pb-4">
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">{group.title}</div>
                      <h3 className="mt-2 font-display text-3xl font-semibold text-gradient-gold">{group.total}</h3>
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-primary" />
                  </div>
                  <div className="mt-5 space-y-4">
                    {group.items.map(([name, value]) => (
                      <div key={name} className="flex items-center justify-between rounded-2xl border border-border/60 bg-background/30 px-4 py-3">
                        <span className="text-sm text-muted-foreground">{name}</span>
                        <span className="font-mono font-semibold text-primary">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-20 grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <div className="panel rounded-[1.75rem] p-7">
              <div className="flex items-center gap-3">
                <Wallet className="h-6 w-6 text-primary" />
                <h3 className="font-display text-2xl font-semibold">Contract display</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Contract data is intentionally presented as a dedicated trust block rather than buried in body copy. Once live, this section can also host audit, lock, and BscScan links.
              </p>
              <div className="mt-6 rounded-[1.5rem] border border-primary/20 bg-primary/7 p-5">
                <div className="text-[11px] uppercase tracking-[0.22em] text-primary">Current status</div>
                <p className="mt-2 break-all font-mono text-sm">{address}</p>
                <button
                  onClick={copy}
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-gold px-4 py-2 text-sm font-semibold text-primary-foreground shadow-gold transition hover:opacity-90"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? "Copied" : "Copy text"}
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="glass rounded-[1.75rem] p-7">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-6 w-6 text-accent" />
                <h3 className="font-display text-2xl font-semibold">Launch readiness notes</h3>
              </div>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted-foreground">
                {[
                  "Surface the final contract address only after deployment and official verification.",
                  "Add direct proof links for liquidity lock, contract verification, and audit publication.",
                  "Keep the tokenomics page updated with any live launch parameters so it stays reference-grade.",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
};

export default Tokenomics;
