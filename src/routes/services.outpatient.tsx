import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { Stethoscope, Repeat, Syringe, HeartPulse, Activity, Scissors, Search } from "lucide-react";

export const Route = createFileRoute("/services/outpatient")({
  head: () => ({
    meta: [
      { title: "Outpatient Services — St Orsola Hospital" },
      { name: "description", content: "Walk-in consultations, follow-up clinics, vaccinations, wellness checkups and more." },
      { property: "og:title", content: "Outpatient Services" },
      { property: "og:description", content: "Convenient, expert outpatient care at St Orsola Hospital." },
    ],
  }),
  component: OutpatientPage,
});

const items = [
  { icon: Stethoscope, t: "Walk-in Consultation", d: "See a doctor without an appointment." },
  { icon: Repeat, t: "Follow-up Clinics", d: "Continuous care for ongoing conditions." },
  { icon: Syringe, t: "Vaccination", d: "Childhood and adult immunization." },
  { icon: HeartPulse, t: "Wellness Checkups", d: "Comprehensive health assessments." },
  { icon: Activity, t: "Chronic Disease Mgmt.", d: "Diabetes, hypertension and more." },
  { icon: Scissors, t: "Minor Procedures", d: "Suturing, dressings, small surgeries." },
  { icon: Search, t: "Screening Services", d: "Cancer, BP, sugar, vision, hearing." },
];

function OutpatientPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Outpatient Services"
        title="Quality care without the wait."
        subtitle="Walk in or schedule online — we make routine and specialist care accessible to everyone."
      />
      <section className="py-20">
        <div className="mx-auto max-w-7xl container-px grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((s) => (
            <div key={s.t} className="rounded-3xl bg-card border border-border p-6 hover:shadow-elegant transition-shadow">
              <div className="size-12 grid place-items-center rounded-xl bg-primary/10 text-primary"><s.icon className="size-5" /></div>
              <h3 className="mt-4 font-display text-lg font-bold">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link to="/appointment" className="inline-flex items-center rounded-full bg-primary text-primary-foreground px-6 py-3 font-semibold">
            Book outpatient visit
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
