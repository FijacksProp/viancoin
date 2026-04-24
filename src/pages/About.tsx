import { Eye, Layers, Shield, Sparkles, Target, TrendingUp } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

const pillars = [
  { icon: Shield, title: "Stability", desc: "VIAN is framed around controls that support market depth, treasury discipline, and holder confidence." },
  { icon: Eye, title: "Transparency", desc: "The interface now foregrounds trust cues, token structure, and security logic in a clearer way." },
  { icon: TrendingUp, title: "Sustainability", desc: "Growth is presented as a long-horizon ecosystem plan rather than short-lived launch excitement." },
  { icon: Sparkles, title: "Utility", desc: "Staking, launchpad, and ecosystem modules remain central to the long-term VIAN narrative." },
];

const About = () => {
  return (
    <SiteLayout>
      <section className="container py-16 md:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="About VIAN"
            title="A stronger identity for a crypto project with ambition"
            subtitle="The About page now speaks more like a protocol thesis: focused on mission clarity, operational trust, and the kind of ecosystem VIAN intends to build."
          />
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="panel rounded-[1.75rem] p-8">
              <div className="flex items-center gap-3">
                <Eye className="h-6 w-6 text-primary" />
                <h3 className="font-display text-3xl font-semibold">Vision</h3>
              </div>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                VIAN aims to become a recognizable DeFi brand on BNB Chain by pairing better project presentation with structured token mechanics, stronger trust cues, and a roadmap that expands utility over time.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="glass rounded-[1.75rem] p-8">
              <div className="flex items-center gap-3">
                <Target className="h-6 w-6 text-primary" />
                <h3 className="font-display text-3xl font-semibold">Mission</h3>
              </div>
              <ul className="mt-5 space-y-3 text-muted-foreground">
                {[
                  "Build a token experience that communicates credibility from the first interaction.",
                  "Create a clearer connection between VIAN's brand, tokenomics, and future utility.",
                  "Support a community-led ecosystem with better trust signaling and execution visibility.",
                  "Scale from token launch into staking, launchpad, and broader DeFi participation.",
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

        <div className="mt-20">
          <SectionHeading eyebrow="Core pillars" title="Why the VIAN story now reads more clearly" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {pillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 80}>
                <div className="glass rounded-[1.75rem] p-6 hover-lift">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-gold shadow-gold">
                    <pillar.icon className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold">{pillar.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{pillar.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-20 grid gap-5 lg:grid-cols-3">
          {[
            { title: "BNB Chain native", desc: "Positioned around a low-fee, high-throughput environment familiar to token communities.", icon: Layers },
            { title: "Execution-focused roadmap", desc: "Presented with clearer staging so users can understand what is done, active, and still ahead.", icon: TrendingUp },
            { title: "Security-aware brand", desc: "Security, contract status, and treasury logic are now treated as visible product layers.", icon: Shield },
          ].map((item, index) => (
            <Reveal key={item.title} delay={index * 90}>
              <div className="panel rounded-[1.75rem] p-6 hover-lift">
                <item.icon className="h-6 w-6 text-primary" />
                <h4 className="mt-4 font-display text-xl font-semibold">{item.title}</h4>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
};

export default About;
