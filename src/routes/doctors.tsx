import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/doctors")({
  head: () => ({
    meta: [
      { title: "Our Doctors — St Orsola Hospital" },
      { name: "description", content: "Meet the specialists and consultants of St Orsola Hospital, Matiri." },
      { property: "og:title", content: "Our Doctors" },
      { property: "og:description", content: "Experienced specialists committed to your wellbeing." },
    ],
  }),
  component: DoctorsPage,
});

const doctors = [
  { name: "Dr. Joseph Mwangi", spec: "General Surgery", years: 14 },
  { name: "Dr. Amina Hassan", spec: "Pediatrics", years: 10 },
  { name: "Dr. Peter Kimaro", spec: "Internal Medicine", years: 18 },
  { name: "Dr. Grace Njoroge", spec: "Obstetrics & Gynecology", years: 12 },
  { name: "Dr. Daniel Otieno", spec: "Orthopedics", years: 15 },
  { name: "Dr. Lillian Mushi", spec: "Cardiology", years: 11 },
  { name: "Dr. Samuel Kato", spec: "Ophthalmology", years: 9 },
  { name: "Dr. Faith Mwakio", spec: "Dentistry", years: 8 },
];

function DoctorsPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Our Doctors"
        title="Experienced specialists. Committed to you."
        subtitle="Board-certified consultants and dedicated clinicians across every department."
      />
      <section className="py-20">
        <div className="mx-auto max-w-7xl container-px grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {doctors.map((d) => (
            <div key={d.name} className="group rounded-3xl overflow-hidden bg-card border border-border hover:shadow-elegant transition-all">
              <div className="aspect-[4/5] bg-gradient-to-br from-primary/15 to-accent/15 grid place-items-center">
                <div className="size-24 rounded-full bg-gradient-to-br from-primary to-accent grid place-items-center text-primary-foreground font-display font-bold text-3xl">
                  {d.name.split(" ").slice(-1)[0][0]}
                </div>
              </div>
              <div className="p-5">
                <div className="font-display font-semibold">{d.name}</div>
                <div className="text-sm text-primary">{d.spec}</div>
                <div className="text-xs text-muted-foreground mt-1">{d.years} years experience</div>
                <Link to="/appointment" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary group-hover:gap-3 transition-all">
                  Book appointment <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
