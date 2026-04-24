import { Download } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";

const sections = [
  { id: "overview", title: "1. Company Overview" },
  { id: "vision", title: "2. Vision & Mission" },
  { id: "sectors", title: "3. Core Sectors" },
  { id: "strategy", title: "4. Growth Strategy" },
  { id: "governance", title: "5. Governance" },
  { id: "roadmap", title: "6. Roadmap" },
  { id: "conclusion", title: "7. Conclusion" },
];

const Whitepaper = () => {
  return (
    <SiteLayout>
      <section className="container py-16 md:py-24">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 inline-block rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              VIAN GROUP · Company Profile v2.0
            </p>
            <h1 className="font-display text-4xl font-bold leading-tight md:text-6xl">
              The <span className="text-gradient-gold">VIAN GROUP</span> Company Profile
            </h1>
            <p className="mt-5 text-lg text-muted-foreground">
              A strategic overview of VIAN's construction and real estate leadership, diversified sector expansion, and global growth agenda.
            </p>
            <Button asChild className="mt-7 bg-gradient-gold font-semibold text-primary-foreground shadow-gold">
              <a href="#overview"><Download className="mr-2 h-4 w-4" /> Read Company Profile</a>
            </Button>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-10 lg:grid-cols-[240px_1fr]">
          <aside className="hidden lg:block">
            <div className="glass sticky top-28 rounded-2xl p-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">Contents</p>
              <ul className="space-y-2 text-sm">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="text-muted-foreground transition-colors hover:text-primary">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <article className="glass space-y-10 rounded-2xl p-6 leading-relaxed text-muted-foreground md:p-10">
            <section id="overview">
              <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">1. Company Overview</h2>
              <p className="mt-4">
                VIAN GROUP is a diversified enterprise anchored by construction and real estate capabilities. The company is designed to deliver institutional-grade execution while scaling into complementary sectors that strengthen long-term resilience.
              </p>
            </section>

            <section id="vision">
              <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">2. Vision & Mission</h2>
              <p className="mt-4">Our vision is to become a globally respected multi-sector company known for quality delivery, strategic expansion, and transparent governance.</p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>Deliver top-tier projects in core sectors with measurable quality standards.</li>
                <li>Scale responsibly across geographies through strategic partnerships.</li>
                <li>Balance growth through diversified business allocation.</li>
              </ul>
            </section>

            <section id="sectors">
              <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">3. Core Sectors</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li><strong className="text-foreground">Construction:</strong> Engineering-led project execution for commercial, civil, and integrated developments.</li>
                <li><strong className="text-foreground">Real Estate:</strong> High-value residential, commercial, and mixed-use development platforms.</li>
                <li><strong className="text-foreground">Diversified Services:</strong> Infrastructure services, advisory, and strategic growth ventures.</li>
              </ul>
            </section>

            <section id="strategy">
              <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">4. Growth Strategy</h2>
              <p className="mt-4">
                VIAN's strategy combines strong core execution with selective global expansion. The company prioritizes high-impact markets, resilient portfolio balance, and long-term partner alignment.
              </p>
            </section>

            <section id="governance">
              <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">5. Governance</h2>
              <p className="mt-4">
                Governance at VIAN emphasizes accountability, transparent decision flows, and verifiable reporting for major enterprise actions.
              </p>
            </section>

            <section id="roadmap">
              <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">6. Roadmap</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li><strong className="text-foreground">Phase 1:</strong> Foundation and flagship delivery.</li>
                <li><strong className="text-foreground">Phase 2:</strong> Scale in construction and real estate.</li>
                <li><strong className="text-foreground">Phase 3:</strong> Diversify and expand globally.</li>
                <li><strong className="text-foreground">Phase 4:</strong> Establish multi-sector market leadership.</li>
              </ul>
            </section>

            <section id="conclusion">
              <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">7. Conclusion</h2>
              <p className="mt-4">
                VIAN GROUP is not defined by one industry. It is a globally oriented enterprise built on construction and real estate strength, expanded through diversified capability, and governed by execution discipline.
              </p>
            </section>
          </article>
        </div>
      </section>
    </SiteLayout>
  );
};

export default Whitepaper;
