import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import careImg from "@/assets/care.jpg";
import { Bed, BedDouble, Baby, Crown, Activity, Stethoscope, ShieldPlus, Apple, Cross } from "lucide-react";

export const Route = createFileRoute("/services/inpatient")({
  head: () => ({
    meta: [
      { title: "Inpatient Services — St Orsola Hospital" },
      { name: "description", content: "Inpatient wards, ICU, NICU, private rooms and 24/7 nursing care at St Orsola Hospital, Matiri." },
      { property: "og:title", content: "Inpatient Services" },
      { property: "og:description", content: "Comfortable wards, ICU/HDU, NBU and round-the-clock nursing care." },
    ],
  }),
  component: InpatientPage,
});

const services = [
  { icon: Bed, t: "Male Wards" },
  { icon: BedDouble, t: "Female Wards" },
  { icon: Baby, t: "Pediatric Wards" },
  { icon: Crown, t: "Private Rooms" },
  { icon: Activity, t: "ICU / HDU" },
  { icon: Baby, t: "NICU / NBU" },
  { icon: ShieldPlus, t: "Isolation Wards" },
  { icon: Stethoscope, t: "24/7 Nursing Care" },
  { icon: Apple, t: "Nutrition Services" },
  { icon: Cross, t: "Spiritual / Chaplain" },
];

function InpatientPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Inpatient Services"
        title="A peaceful place to heal — with care that never sleeps."
        subtitle="Comfortable wards, attentive nursing and family-friendly facilities support your full recovery."
      />
      <section className="py-20">
        <div className="mx-auto max-w-7xl container-px grid lg:grid-cols-2 gap-12 items-center">
          <img src={careImg} alt="Inpatient care" className="rounded-3xl shadow-elegant" loading="lazy" width={1280} height={896} />
          <div className="grid sm:grid-cols-2 gap-4">
            {services.map((s) => (
              <div key={s.t} className="rounded-2xl bg-card border border-border p-5 hover:shadow-soft transition-shadow">
                <div className="size-10 grid place-items-center rounded-lg bg-accent/15 text-accent"><s.icon className="size-5" /></div>
                <div className="mt-3 font-display font-semibold">{s.t}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 text-center">
          <Link to="/appointment" className="inline-flex items-center rounded-full bg-primary text-primary-foreground px-6 py-3 font-semibold">
            Schedule admission
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
