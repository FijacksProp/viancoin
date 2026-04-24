import { AlertTriangle, FileCheck2, Lock, ShieldCheck, Users } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const pillars = [
  { icon: FileCheck2, title: "Independent reviews", status: "Planned", desc: "The governance structure leaves room for third-party quality and compliance assessments." },
  { icon: Users, title: "Leadership controls", status: "Active", desc: "Multi-party decision controls and accountable approvals are treated as visible trust signals." },
  { icon: Lock, title: "Risk safeguards", status: "Ongoing", desc: "Project, financial, and operational safeguards are embedded into enterprise execution." },
];

const protections = [
  "Governance and approval flows are communicated in clear, verifiable language.",
  "Concentration risk is managed through diversified portfolio allocation.",
  "Operational controls are applied across project planning, execution, and reporting.",
  "Treasury visibility and public updates strengthen stakeholder confidence.",
  "Verified documentation should be published for major milestones and claims.",
  "No hidden control structures should exist in critical governance workflows.",
];

const faqs = [
  {
    q: "How is governance handled at VIAN GROUP?",
    a: "Key strategic actions are expected to follow transparent approval processes with clear accountability.",
  },
  {
    q: "Will third-party reviews be published?",
    a: "The recommended model is to publish material compliance and quality reviews directly on official channels.",
  },
  {
    q: "How is risk managed across sectors?",
    a: "Diversified operations, staged investment planning, and governance controls are used to reduce concentration and execution risk.",
  },
  {
    q: "Why is this page important?",
    a: "Stakeholders evaluate governance credibility quickly. Transparent controls and verifiable reporting support long-term trust.",
  },
];

const Security = () => {
  return (
    <SiteLayout>
      <section className="container py-16 md:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Governance"
            title="Trust and governance made visible across the enterprise"
            subtitle="This page is designed as a proof layer for how VIAN manages quality, risk, and decision accountability while scaling globally."
          />
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {pillars.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 90}>
              <div className="panel rounded-[1.75rem] p-7 hover-lift">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-gold shadow-gold">
                    <pillar.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <span className="rounded-full border border-primary/20 bg-primary/8 px-3 py-1 text-xs uppercase tracking-[0.18em] text-primary">
                    {pillar.status}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{pillar.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="glass rounded-[1.75rem] p-7">
              <ShieldCheck className="h-7 w-7 text-primary" />
              <h3 className="mt-4 font-display text-3xl font-semibold">Stakeholder protections</h3>
              <ul className="mt-5 space-y-3">
                {protections.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                    <span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="panel rounded-[1.75rem] border border-amber-500/20 p-7">
              <AlertTriangle className="h-7 w-7 text-amber-400" />
              <h3 className="mt-4 font-display text-3xl font-semibold">Risk disclosure</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Growth initiatives carry market, operational, and execution risks. Strong branding helps, but verifiable governance and transparent reporting are what sustain confidence.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-20">
          <SectionHeading eyebrow="FAQ" title="Governance questions answered directly" />
          <div className="glass mx-auto mt-10 max-w-3xl rounded-[1.75rem] p-2">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={faq.q} value={`item-${index}`} className="border-border/60 px-4">
                  <AccordionTrigger className="text-left font-display text-base">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default Security;
