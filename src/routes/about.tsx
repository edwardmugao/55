import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import doctorsImg from "@/assets/doctors-team.jpg";
import careImg from "@/assets/care.jpg";
import { Award, HeartPulse, ShieldCheck, Sparkles, Target, Users } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — St Orsola Hospital, Matiri" },
      { name: "description", content: "Learn the history, mission, vision and values of St Orsola Hospital, Matiri." },
      { property: "og:title", content: "About St Orsola Hospital" },
      { property: "og:description", content: "Faith-based mission hospital serving Matiri with international standard healthcare." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="About Us"
        title="Built on faith. Driven by compassion. Trusted for excellence."
        subtitle="For over two decades, St Orsola Hospital has stood as a beacon of healing in Matiri — serving every patient with dignity, regardless of background."
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl container-px grid lg:grid-cols-2 gap-12 items-center">
          <img src={doctorsImg} alt="Hospital team" className="rounded-3xl shadow-elegant" loading="lazy" width={1280} height={896} />
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold">Our story</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              St Orsola Hospital was founded as a Catholic mission outreach to bring quality medical care to the
              underserved communities of Matiri. From a small dispensary, we have grown into a 180-bed facility
              with modern theatres, intensive care, maternity, and specialist clinics.
            </p>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              Today, we serve over 120,000 patients each year — combining cutting-edge medicine with the compassion
              that has always defined our mission.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-secondary/40">
        <div className="mx-auto max-w-7xl container-px grid md:grid-cols-3 gap-5">
          {[
            { icon: Target, t: "Our Mission", d: "To provide compassionate, holistic and accessible healthcare of international standards to every patient." },
            { icon: Sparkles, t: "Our Vision", d: "To be the leading mission hospital advancing community health, hope and dignity." },
            { icon: HeartPulse, t: "Our Values", d: "Faith, compassion, excellence, integrity, teamwork and stewardship." },
          ].map((b) => (
            <div key={b.t} className="rounded-3xl bg-card border border-border p-7 shadow-soft">
              <div className="size-12 grid place-items-center rounded-xl bg-primary text-primary-foreground"><b.icon className="size-5" /></div>
              <h3 className="mt-4 font-display text-xl font-bold">{b.t}</h3>
              <p className="mt-2 text-muted-foreground">{b.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl container-px grid lg:grid-cols-2 gap-12 items-center">
          <div className="rounded-3xl bg-gradient-to-br from-primary to-accent text-primary-foreground p-8 md:p-12 shadow-elegant">
            <p className="text-xs uppercase tracking-[0.3em] opacity-80">From the Director</p>
            <h2 className="mt-3 font-display text-3xl font-bold">"Healing the body, lifting the spirit."</h2>
            <p className="mt-5 opacity-90 leading-relaxed">
              At St Orsola, we believe every person deserves dignified, expert care. Our doors are open to all —
              and our hearts are committed to serving you with the very best medicine and compassion.
            </p>
            <p className="mt-6 font-semibold">— Dr. Maria Tesha, Hospital Director</p>
          </div>
          <img src={careImg} alt="Patient care" className="rounded-3xl shadow-elegant" loading="lazy" width={1280} height={896} />
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl container-px">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center">Accreditations & Outreach</h2>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: Award, t: "Accredited Facility", d: "Ministry of Health certified." },
              { icon: ShieldCheck, t: "Quality Assured", d: "ISO-aligned clinical protocols." },
              { icon: Users, t: "Community Outreach", d: "Mobile clinics & screening camps." },
              { icon: HeartPulse, t: "Mission Foundation", d: "Faith-based, non-profit care." },
            ].map((a) => (
              <div key={a.t} className="rounded-2xl border border-border bg-card p-6 text-center">
                <div className="mx-auto size-12 grid place-items-center rounded-xl bg-accent/15 text-accent"><a.icon className="size-5" /></div>
                <div className="mt-3 font-display font-semibold">{a.t}</div>
                <div className="text-sm text-muted-foreground mt-1">{a.d}</div>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/appointment" className="inline-flex items-center rounded-full bg-primary text-primary-foreground px-6 py-3 font-semibold">
              Book an appointment
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
