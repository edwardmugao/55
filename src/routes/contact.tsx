import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { MapPin, Phone, Mail, Clock, Ambulance } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — St Orsola Hospital, Matiri" },
      { name: "description", content: "Reach St Orsola Hospital — directions, phone, email, emergency line." },
      { property: "og:title", content: "Contact St Orsola Hospital" },
      { property: "og:description", content: "Get in touch with our team — we're here 24/7." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <SiteLayout>
      <PageHero eyebrow="Contact" title="We're here, day and night." subtitle="Reach us by phone, email or visit us in Matiri. Emergencies are answered 24/7." />
      <section className="py-20">
        <div className="mx-auto max-w-7xl container-px grid lg:grid-cols-2 gap-12">
          <div>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { icon: MapPin, t: "Address", d: "St Orsola Hospital, Matiri, Tanzania" },
                { icon: Phone, t: "Reception", d: "+255 000 000 000" },
                { icon: Ambulance, t: "Emergency", d: "+255 000 000 000" },
                { icon: Mail, t: "Email", d: "info@storsola-matiri.org" },
                { icon: Clock, t: "Hours", d: "Open 24 hours · 7 days" },
              ].map((c) => (
                <div key={c.t} className="rounded-2xl bg-card border border-border p-5">
                  <div className="size-10 grid place-items-center rounded-lg bg-primary/10 text-primary"><c.icon className="size-5" /></div>
                  <div className="mt-3 font-display font-semibold">{c.t}</div>
                  <div className="text-sm text-muted-foreground mt-1">{c.d}</div>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-3xl overflow-hidden border border-border">
              <iframe
                title="Map"
                src="https://www.google.com/maps?q=Matiri%20Tanzania&output=embed"
                className="w-full h-72 border-0"
                loading="lazy"
              />
            </div>
          </div>
          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="rounded-3xl bg-card border border-border p-7 shadow-soft space-y-4"
          >
            <h2 className="font-display text-2xl font-bold">Send us a message</h2>
            <p className="text-sm text-muted-foreground">We typically respond within 24 hours.</p>
            <input required placeholder="Full name" className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary" />
            <div className="grid sm:grid-cols-2 gap-4">
              <input required type="email" placeholder="Email" className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary" />
              <input required type="tel" placeholder="Phone" className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <input placeholder="Subject" className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary" />
            <textarea required rows={5} placeholder="Your message" className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary" />
            <button className="w-full rounded-full bg-primary text-primary-foreground px-6 py-3 font-semibold hover:bg-primary-glow transition-colors">
              {sent ? "Thank you — message sent!" : "Send message"}
            </button>
          </form>
        </div>
      </section>
    </SiteLayout>
  );
}
