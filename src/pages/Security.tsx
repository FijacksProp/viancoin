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
  { icon: FileCheck2, title: "Smart contract audit", status: "Planned", desc: "The design now leaves clear space for an eventual third-party audit and published verification assets." },
  { icon: Users, title: "Multi-sig treasury", status: "Active", desc: "Treasury and admin actions are framed as governance trust signals, not fine print." },
  { icon: Lock, title: "Liquidity lock", status: "Launch step", desc: "Liquidity protection remains one of the most important cues for user confidence at deployment." },
];

const protections = [
  "Ownership and permission flows should be communicated in plain, verifiable language.",
  "Anti-whale limits help reduce concentration risk during early market behavior.",
  "Anti-bot launch protection supports a fairer trading environment from day one.",
  "Treasury visibility and public reporting increase operational trust.",
  "Verified contracts and proof links should be surfaced directly on this page after launch.",
  "No hidden mint or exploit-prone behaviors should exist in the token contract.",
];

const faqs = [
  {
    q: "Is the VIAN smart contract audited?",
    a: "The planned pattern is to publish any completed audit directly on this page and reference it across official community channels.",
  },
  {
    q: "How should ownership be handled?",
    a: "Ownership should be renounced or transferred to a transparent multi-sig structure once launch configuration is complete.",
  },
  {
    q: "How is liquidity protected?",
    a: "The preferred trust pattern is to lock launch liquidity and publish proof links so users can verify it independently.",
  },
  {
    q: "What protects the market from concentration risk?",
    a: "Anti-whale and anti-bot controls are intended to reduce manipulation risk during the earliest trading windows.",
  },
  {
    q: "Why does this page matter so much?",
    a: "Crypto users look for security proof immediately. A strong security page helps convert skepticism into confidence if the claims are backed by live data.",
  },
];

const Security = () => {
  return (
    <SiteLayout>
      <section className="container py-16 md:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Security"
            title="Trust cues made more visible and more useful"
            subtitle="The security page is now framed as a proof layer for the project. It aims to show what will be verifiable at launch and why those signals matter to holders."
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
              <h3 className="mt-4 font-display text-3xl font-semibold">Investor protections</h3>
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
                Crypto assets are volatile and speculative. Clear UI can improve confidence, but only verifiable launch data, transparent communication, and public proof links can truly support trust.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-20">
          <SectionHeading eyebrow="FAQ" title="Security questions answered more directly" />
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
