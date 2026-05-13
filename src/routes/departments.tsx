import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import {
  Stethoscope, Baby, Scissors, Bone, Smile, Eye, Ear, HeartPulse, Brain,
  Sparkles, ShieldPlus, Activity, Pill, ClipboardPlus, FlaskConical, Cross, ArrowRight
} from "lucide-react";

export const Route = createFileRoute("/departments")({
  head: () => ({
    meta: [
      { title: "Departments — St Orsola Hospital" },
      { name: "description", content: "Specialized departments at St Orsola Hospital Matiri — from general medicine to advanced surgery." },
      { property: "og:title", content: "Departments — St Orsola Hospital" },
      { property: "og:description", content: "Comprehensive specialist departments under one roof." },
    ],
  }),
  component: DepartmentsPage,
});

const list = [
  { icon: Stethoscope, name: "General Medicine", desc: "Primary care, diagnosis and chronic disease management." },
  { icon: Baby, name: "Pediatrics", desc: "Specialized care for infants, children and adolescents." },
  { icon: Scissors, name: "Surgery", desc: "General and specialized surgical services." },
  { icon: Bone, name: "Orthopedics", desc: "Bone, joint and musculoskeletal care." },
  { icon: Smile, name: "Dental Clinic", desc: "Modern dental treatment and oral hygiene." },
  { icon: Eye, name: "Eye Clinic", desc: "Comprehensive ophthalmology services." },
  { icon: Ear, name: "ENT", desc: "Ear, nose and throat consultation and surgery." },
  { icon: HeartPulse, name: "Cardiology", desc: "Heart health screening and treatment." },
  { icon: Brain, name: "Neurology", desc: "Brain and nervous system care." },
  { icon: ShieldPlus, name: "Oncology", desc: "Cancer screening and care coordination." },
  { icon: Sparkles, name: "Dermatology", desc: "Skin, hair and nail conditions." },
  { icon: Activity, name: "Physiotherapy", desc: "Rehabilitation and movement therapy." },
  { icon: ClipboardPlus, name: "Dialysis Unit", desc: "Renal care and dialysis services." },
  { icon: HeartPulse, name: "Mental Health", desc: "Counseling and psychiatric care." },
  { icon: Pill, name: "Diabetes Clinic", desc: "Diabetes screening, education, follow-up." },
  { icon: Cross, name: "HIV / TB Clinic", desc: "Confidential testing, treatment and support." },
  { icon: FlaskConical, name: "Laboratory", desc: "Accurate, fast diagnostic testing." },
];

function DepartmentsPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Departments"
        title="Specialist care across every stage of life."
        subtitle="Our integrated departments work together to deliver seamless, expert healthcare."
      />
      <section className="py-20">
        <div className="mx-auto max-w-7xl container-px grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {list.map((d) => (
            <article key={d.name} className="group rounded-3xl bg-card border border-border p-6 hover:shadow-elegant hover:border-primary/40 transition-all">
              <div className="size-12 grid place-items-center rounded-xl bg-gradient-to-br from-primary to-primary-glow text-primary-foreground"><d.icon className="size-5" /></div>
              <h3 className="mt-4 font-display text-lg font-bold">{d.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d.desc}</p>
              <div className="mt-4 text-xs text-muted-foreground">Mon–Sat · 8:00–17:00 · Emergency 24/7</div>
              <Link to="/appointment" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary group-hover:gap-3 transition-all">
                Book appointment <ArrowRight className="size-3.5" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
