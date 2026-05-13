import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import surgeryImg from "@/assets/surgery.jpg";
import { Scissors, Bone, Baby, Eye, Ear, ShieldPlus, Activity, Sparkles } from "lucide-react";

export const Route = createFileRoute("/services/surgery")({
  head: () => ({
    meta: [
      { title: "Surgery — St Orsola Hospital" },
      { name: "description", content: "Modern operating theatres and expert surgical teams at St Orsola Hospital, Matiri." },
      { property: "og:title", content: "Surgery — St Orsola Hospital" },
      { property: "og:description", content: "Advanced, safe and compassionate surgical care." },
      { property: "og:image", content: "/src/assets/surgery.jpg" },
    ],
  }),
  component: SurgeryPage,
});

const types = [
  { icon: Scissors, t: "General Surgery" },
  { icon: Bone, t: "Orthopedic Surgery" },
  { icon: Baby, t: "Gynecological Surgery" },
  { icon: Ear, t: "ENT Surgery" },
  { icon: Eye, t: "Eye Surgery" },
  { icon: Baby, t: "Pediatric Surgery" },
  { icon: ShieldPlus, t: "Emergency Surgery" },
  { icon: Sparkles, t: "Laparoscopic Surgery" },
];

function SurgeryPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Surgical Services"
        title="Precision surgery in modern theatres."
        subtitle="Our experienced surgical teams use advanced equipment and rigorous safety protocols for every procedure."
      />
      <section className="py-20">
        <div className="mx-auto max-w-7xl container-px grid lg:grid-cols-[1.2fr,1fr] gap-12 items-center">
          <img src={surgeryImg} alt="Modern operating theatre" className="rounded-3xl shadow-elegant" loading="lazy" width={1280} height={896} />
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold">Surgery at St Orsola</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Our state-of-the-art operating theatres are supported by ICU and HDU recovery,
              skilled anesthesiologists, and dedicated nursing teams who guide you from
              pre-op through full recovery.
            </p>
            <ul className="mt-6 space-y-2 text-sm">
              {["Pre-operative assessment & counseling", "Modern anesthesia & monitoring", "Sterile surgical environment", "ICU/HDU post-op support", "Compassionate recovery care"].map((p) => (
                <li key={p} className="flex gap-2"><span className="text-accent">●</span>{p}</li>
              ))}
            </ul>
            <Link to="/appointment" className="mt-8 inline-flex items-center rounded-full bg-primary text-primary-foreground px-6 py-3 font-semibold">
              Surgical consultation
            </Link>
          </div>
        </div>
      </section>
      <section className="py-16 bg-secondary/40">
        <div className="mx-auto max-w-7xl container-px">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center">Types of Surgery</h2>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {types.map((t) => (
              <div key={t.t} className="rounded-2xl bg-card border border-border p-5 hover:shadow-soft transition-shadow">
                <div className="size-10 grid place-items-center rounded-lg bg-primary text-primary-foreground"><t.icon className="size-5" /></div>
                <div className="mt-3 font-display font-semibold">{t.t}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
