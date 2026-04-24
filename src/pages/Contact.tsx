import { useState } from "react";
import { Globe, Mail, MessageCircle, Send, Twitter } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const channels = [
  { icon: Twitter, name: "X / Twitter", handle: "@vbfcrb", href: "https://x.com/vbfcrb", desc: "Corporate announcements, strategic updates, and global expansion news." },
  { icon: Send, name: "Telegram", handle: "Coming soon", href: "#", desc: "Future channel for investor and partner communication." },
  { icon: MessageCircle, name: "Discord", handle: "Coming soon", href: "#", desc: "Potential workspace for teams, collaborators, and community programs." },
  { icon: Mail, name: "Email", handle: "hello@viancoin.io", href: "mailto:hello@viancoin.io", desc: "For partnerships, institutional engagement, and enterprise opportunities." },
];

const Contact = () => {
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      (event.target as HTMLFormElement).reset();
      toast.success("Message sent - our team will get back to you shortly.");
    }, 800);
  };

  return (
    <SiteLayout>
      <section className="container py-16 md:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Connect with VIAN for global and diversified opportunities"
            subtitle="From construction and real estate to broader strategic collaborations, this contact hub is structured for partners, investors, and enterprise stakeholders."
          />
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {channels.map((channel, index) => (
            <Reveal key={channel.name} delay={index * 80}>
              <a
                href={channel.href}
                target={channel.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="panel block rounded-[1.75rem] p-6 hover-lift"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-gold shadow-gold">
                  <channel.icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold">{channel.name}</h3>
                <p className="mt-2 font-mono text-sm text-primary">{channel.handle}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{channel.desc}</p>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="glass rounded-[1.75rem] p-7">
              <Globe className="h-7 w-7 text-primary" />
              <h3 className="mt-4 font-display text-3xl font-semibold">Build with VIAN GROUP</h3>
              <p className="mt-3 text-muted-foreground">
                Whether you represent an investment firm, a real estate institution, a construction partner, or a strategic venture, our team is ready to explore scalable collaboration.
              </p>
              <div className="mt-6 space-y-3 text-sm text-muted-foreground">
                <p><span className="font-semibold text-foreground">Partnerships:</span> partners@viancoin.io</p>
                <p><span className="font-semibold text-foreground">Press:</span> press@viancoin.io</p>
                <p><span className="font-semibold text-foreground">Support:</span> support@viancoin.io</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form onSubmit={onSubmit} className="panel rounded-[1.75rem] space-y-5 p-6 sm:p-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" required placeholder="Your name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" required placeholder="you@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" required placeholder="How can we support your goals?" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" required rows={5} placeholder="Tell us about your project, market, or partnership objective..." />
              </div>
              <Button type="submit" disabled={submitting} className="w-full rounded-full bg-gradient-gold font-semibold text-primary-foreground shadow-gold">
                {submitting ? "Sending..." : "Send message"}
              </Button>
            </form>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
};

export default Contact;
