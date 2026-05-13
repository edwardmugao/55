import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { Calendar, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/appointment")({
  head: () => ({
    meta: [
      { title: "Book an Appointment — St Orsola Hospital" },
      { name: "description", content: "Schedule a doctor's appointment online at St Orsola Hospital, Matiri." },
      { property: "og:title", content: "Book an Appointment" },
      { property: "og:description", content: "Online appointment booking for outpatient and specialist consultations." },
    ],
  }),
  component: AppointmentPage,
});

const departments = ["General Medicine", "Pediatrics", "Surgery", "Maternity", "Orthopedics", "Dental", "Eye Clinic", "ENT", "Cardiology", "Dermatology"];

function AppointmentPage() {
  const [done, setDone] = useState(false);
  return (
    <SiteLayout>
      <PageHero eyebrow="Online Appointment" title="Book your visit in under a minute." subtitle="Choose a department, pick a date, and our team will confirm shortly." />
      <section className="py-20">
        <div className="mx-auto max-w-3xl container-px">
          {done ? (
            <div className="rounded-3xl bg-card border border-border p-10 text-center shadow-elegant">
              <CheckCircle2 className="size-14 mx-auto text-accent" />
              <h2 className="mt-4 font-display text-2xl font-bold">Appointment requested!</h2>
              <p className="mt-2 text-muted-foreground">We've received your request and will confirm by phone shortly.</p>
            </div>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); setDone(true); }}
              className="rounded-3xl bg-card border border-border p-7 md:p-10 shadow-soft space-y-5"
            >
              <div className="flex items-center gap-3">
                <div className="size-12 grid place-items-center rounded-xl bg-primary text-primary-foreground"><Calendar className="size-5" /></div>
                <div>
                  <h2 className="font-display text-2xl font-bold">Appointment details</h2>
                  <p className="text-sm text-muted-foreground">All fields are required.</p>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <input required placeholder="Full name" className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary" />
                <input required type="tel" placeholder="Phone number" className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary" />
                <input required type="email" placeholder="Email" className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary" />
                <select required className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary">
                  <option value="">Select department</option>
                  {departments.map((d) => <option key={d}>{d}</option>)}
                </select>
                <input required type="date" className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary" />
                <input required type="time" className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <textarea rows={4} placeholder="Briefly describe your concern (optional)" className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary" />
              <button className="w-full rounded-full bg-primary text-primary-foreground px-6 py-3 font-semibold hover:bg-primary-glow transition-colors">
                Request appointment
              </button>
            </form>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}
