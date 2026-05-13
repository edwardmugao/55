import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import labImg from "@/assets/lab.jpg";
import { FlaskConical, Droplets, Scan, Microscope, Activity, FileSearch } from "lucide-react";

export const Route = createFileRoute("/services/laboratory")({
  head: () => ({
    meta: [
      { title: "Laboratory & Diagnostics — St Orsola Hospital" },
      { name: "description", content: "Comprehensive diagnostic services: lab, imaging, blood bank, CT and ultrasound." },
      { property: "og:title", content: "Laboratory & Diagnostics" },
      { property: "og:description", content: "Fast, accurate diagnostics powering better treatment decisions." },
      { property: "og:image", content: "/src/assets/lab.jpg" },
    ],
  }),
  component: LabPage,
});

const items = [
  { icon: FlaskConical, t: "Laboratory Testing", d: "Hematology, biochemistry, microbiology and more." },
  { icon: Droplets, t: "Blood Bank", d: "Safe, screened blood and transfusion services." },
  { icon: Scan, t: "Imaging Services", d: "CT, X-ray, ultrasound and ECG." },
  { icon: Microscope, t: "Pathology", d: "Histology and cytology with rapid turnaround." },
  { icon: Activity, t: "Cardiac Diagnostics", d: "ECG, Echo and stress testing." },
  { icon: FileSearch, t: "Health Screening", d: "Comprehensive wellness panels." },
];

function LabPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Laboratory & Diagnostics"
        title="Accurate answers, faster healing."
        subtitle="Our modern diagnostic suite brings precision testing and imaging under one roof."
      />
      <section className="py-20">
        <div className="mx-auto max-w-7xl container-px grid lg:grid-cols-[1fr,1.2fr] gap-12 items-center">
          <div className="grid sm:grid-cols-2 gap-4">
            {items.map((s) => (
              <div key={s.t} className="rounded-2xl bg-card border border-border p-5 hover:shadow-soft transition-shadow">
                <div className="size-10 grid place-items-center rounded-lg bg-accent/15 text-accent"><s.icon className="size-5" /></div>
                <div className="mt-3 font-display font-semibold">{s.t}</div>
                <div className="text-sm text-muted-foreground mt-1">{s.d}</div>
              </div>
            ))}
          </div>
          <img src={labImg} alt="Modern laboratory" className="rounded-3xl shadow-elegant" loading="lazy" width={1280} height={896} />
        </div>
        <div className="mt-12 text-center">
          <Link to="/appointment" className="inline-flex items-center rounded-full bg-primary text-primary-foreground px-6 py-3 font-semibold">
            Request a test
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
