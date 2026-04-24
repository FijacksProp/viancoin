import { Eye, Globe2, Shield, Sparkles, Target, TrendingUp } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

const pillars = [
  { icon: Shield, title: "Execution Quality", desc: "Projects are delivered with operational discipline, safety standards, and long-horizon value focus." },
  { icon: Eye, title: "Transparency", desc: "Planning, milestones, and governance communication are treated as visible trust signals." },
  { icon: TrendingUp, title: "Scalable Growth", desc: "The company expands through balanced sector strategy rather than single-line dependency." },
  { icon: Sparkles, title: "Diversification", desc: "Construction and real estate remain core while new verticals drive resilience and future upside." },
];

const About = () => {
  return (
    <SiteLayout>
      <section className="container py-16 md:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="About VIAN GROUP"
            title="A global diversified company built from strong core sectors"
            subtitle="VIAN is positioned beyond a single industry identity. We combine construction and real estate leadership with broader multi-sector expansion to build durable long-term enterprise value."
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
                To become a globally respected enterprise known for top-tier delivery in construction and real estate, while continuously expanding into complementary sectors that strengthen impact and stability.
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
                  "Deliver premium projects and assets with measurable execution quality.",
                  "Build diversified revenue and capability across interconnected industries.",
                  "Create trusted partnerships with governments, institutions, and private sector leaders.",
                  "Scale globally while maintaining local excellence and governance discipline.",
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
          <SectionHeading eyebrow="Core pillars" title="Why the VIAN model is built for global relevance" />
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
            { title: "Construction & Infrastructure", desc: "Engineering-led project delivery for commercial, residential, and civil infrastructure environments.", icon: Sparkles },
            { title: "Real Estate Development", desc: "High-value property and mixed-use projects designed for long-term institutional quality.", icon: TrendingUp },
            { title: "Global Market Expansion", desc: "Cross-market growth strategy through partnerships, operational platforms, and diversified sectors.", icon: Globe2 },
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
