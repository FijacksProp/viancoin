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
  { icon: Twitter, name: "X / Twitter", handle: "@vbfcrb", href: "https://x.com/vbfcrb", desc: "Official announcements, product updates, and launch communication." },
  { icon: Send, name: "Telegram", handle: "Coming soon", href: "#", desc: "Future hub for real-time holder and community discussion." },
  { icon: MessageCircle, name: "Discord", handle: "Coming soon", href: "#", desc: "Potential home for builders, contributors, and ecosystem conversations." },
  { icon: Mail, name: "Email", handle: "hello@viancoin.io", href: "mailto:hello@viancoin.io", desc: "For partnerships, business outreach, and strategic contact." },
];

const Contact = () => {
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      (event.target as HTMLFormElement).reset();
      toast.success("Message sent - we will follow up shortly.");
    }, 800);
  };

  return (
    <SiteLayout>
      <section className="container py-16 md:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Community access with a cleaner crypto presentation"
            subtitle="The contact page now works more like a communications hub, making room for social channels, partnership outreach, and broader ecosystem coordination."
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
              <h3 className="mt-4 font-display text-3xl font-semibold">Build with the VIAN network</h3>
              <p className="mt-3 text-muted-foreground">
                Whether you are a partner, investor, contributor, or community supporter, this page is structured to feel more like a serious project touchpoint than a generic contact form.
              </p>
              <div className="mt-6 space-y-3 text-sm text-muted-foreground">
                <p><span className="font-semibold text-foreground">Partnerships:</span> partners@viancoin.io</p>
                <p><span className="font-semibold text-foreground">Press:</span> press@viancoin.io</p>
                <p><span className="font-semibold text-foreground">Support:</span> support@viancoin.io</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form onSubmit={onSubmit} className="panel rounded-[1.75rem] p-7 space-y-5">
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
                <Input id="subject" required placeholder="How can we help?" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" required rows={5} placeholder="Tell us a bit more..." />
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
