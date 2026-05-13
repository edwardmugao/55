import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Ambulance, Stethoscope, FlaskConical, Pill, Hospital, Calendar,
  HeartPulse, Baby, Scissors, Bone, Eye, Smile, Brain, Activity,
  ShieldCheck, Award, Clock, Sparkles, Users, Quote, ArrowRight, PhoneCall,
} from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import heroImg from "@/assets/hero-hospital.jpg";
import doctorsImg from "@/assets/doctors-team.jpg";
import careImg from "@/assets/care.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "St Orsola Hospital Matiri — Compassionate Mission Healthcare" },
      { name: "description", content: "International standard, faith-based hospital in Matiri. 24/7 emergency, surgery, maternity, diagnostics, specialist clinics." },
      { property: "og:title", content: "St Orsola Hospital — Matiri" },
      { property: "og:description", content: "Compassionate healthcare with international standards." },
    ],
  }),
  component: HomePage,
});

const quickAccess = [
  { icon: Ambulance, title: "24/7 Emergency", desc: "Round-the-clock critical care", to: "/contact", color: "emergency" },
  { icon: PhoneCall, title: "Ambulance", desc: "Rapid response transport", to: "/contact" },
  { icon: Calendar, title: "Online Appointment", desc: "Book in under a minute", to: "/appointment" },
  { icon: Pill, title: "Pharmacy", desc: "Prescriptions & refills", to: "/departments" },
  { icon: FlaskConical, title: "Laboratory", desc: "Accurate diagnostics", to: "/services/laboratory" },
  { icon: Stethoscope, title: "Specialist Clinics", desc: "Expert consultations", to: "/departments" },
];

const departments = [
  { icon: Stethoscope, name: "General Medicine" },
  { icon: Scissors, name: "Surgery" },
  { icon: Baby, name: "Pediatrics" },
  { icon: HeartPulse, name: "Maternity" },
  { icon: FlaskConical, name: "Laboratory" },
  { icon: Pill, name: "Pharmacy" },
  { icon: Activity, name: "ICU / HDU" },
  { icon: Bone, name: "Orthopedics" },
  { icon: Smile, name: "Dental" },
  { icon: Eye, name: "Eye Clinic" },
  { icon: Brain, name: "Neurology" },
  { icon: Hospital, name: "Inpatient Care" },
];

const whyUs = [
  { icon: Sparkles, title: "Modern Equipment", desc: "Advanced theatre, lab and imaging technology." },
  { icon: Users, title: "Qualified Specialists", desc: "Board-certified doctors and dedicated nurses." },
  { icon: Clock, title: "24/7 Care", desc: "Always open for emergencies and urgent care." },
  { icon: ShieldCheck, title: "Affordable Services", desc: "Mission pricing with insurance partners." },
  { icon: HeartPulse, title: "Mission Compassion", desc: "Faith-rooted, dignified patient care." },
  { icon: Award, title: "Advanced Diagnostics", desc: "Rapid, accurate results you can trust." },
];

const doctors = [
  { name: "Dr. Joseph Mwangi", spec: "General Surgery", years: 14 },
  { name: "Dr. Amina Hassan", spec: "Pediatrics", years: 10 },
  { name: "Dr. Peter Kimaro", spec: "Internal Medicine", years: 18 },
  { name: "Dr. Grace Njoroge", spec: "Obstetrics & Gynecology", years: 12 },
];

const testimonials = [
  { name: "Esther M.", text: "The care I received was beyond exceptional. Compassionate doctors and a peaceful environment.", role: "Patient" },
  { name: "John K.", text: "Modern facilities and a team that truly listens. They saved my father’s life.", role: "Family member" },
  { name: "Sarah L.", text: "From booking to discharge, every step felt human. A truly mission-driven hospital.", role: "Patient" },
];

const news = [
  { title: "Free Diabetes Screening Week", date: "Jun 2", excerpt: "Open community screening for blood sugar and BP at our outpatient wing." },
  { title: "New CT Scanner Now Live", date: "May 18", excerpt: "Faster, lower-dose imaging now available in our diagnostics unit." },
  { title: "Maternal Health Workshop", date: "May 5", excerpt: "Expectant mothers learn about safe pregnancy, nutrition and newborn care." },
];

function useCountUp(target: number, duration = 1600) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (t: number) => {
            const p = Math.min(1, (t - start) / duration);
            setVal(Math.floor(target * (1 - Math.pow(1 - p, 3))));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, [target, duration]);
  return { val, ref };
}

function StatCounter({ target, label, suffix = "+" }: { target: number; label: string; suffix?: string }) {
  const { val, ref } = useCountUp(target);
  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-4xl md:text-5xl font-bold gradient-text">
        {val.toLocaleString()}{suffix}
      </div>
      <div className="mt-2 text-sm text-muted-foreground">{label}</div>
    </div>
  );
}

function HomePage() {
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="St Orsola Hospital exterior" className="size-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/30" />
        </div>
        <div className="relative mx-auto max-w-7xl container-px py-24 md:py-36 text-primary-foreground">
          <div className="max-w-3xl" style={{ animation: "fade-up 0.8s ease-out" }}>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-4 py-1.5 text-xs font-medium ring-1 ring-white/20">
              <Sparkles className="size-3.5" /> Faith · Compassion · Excellence
            </span>
            <h1 className="mt-6 font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.02]">
              Compassionate Healthcare with <span className="text-accent">International Standards</span>
            </h1>
            <p className="mt-6 text-base md:text-xl opacity-90 max-w-2xl">
              Serving communities through advanced treatment, faith, compassion, and excellence —
              available to you 24 hours a day at St Orsola Hospital, Matiri.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/appointment" className="inline-flex items-center gap-2 rounded-full bg-accent text-accent-foreground px-6 py-3 font-semibold shadow-elegant hover:scale-[1.02] transition-transform">
                <Calendar className="size-5" /> Book Appointment
              </Link>
              <a href="tel:+255000000000" className="inline-flex items-center gap-2 rounded-full bg-emergency text-emergency-foreground px-6 py-3 font-semibold shadow-elegant hover:scale-[1.02] transition-transform">
                <Ambulance className="size-5" /> Emergency Services
              </a>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur px-6 py-3 font-semibold ring-1 ring-white/30 hover:bg-white/20 transition-colors">
                Contact Us <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK ACCESS */}
      <section className="relative -mt-12 md:-mt-16 z-10">
        <div className="mx-auto max-w-7xl container-px">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
            {quickAccess.map((q) => (
              <Link
                key={q.title}
                to={q.to}
                className="glass rounded-2xl p-4 md:p-5 hover:-translate-y-1 transition-transform shadow-soft group"
              >
                <div className={`size-11 grid place-items-center rounded-xl ${q.color === "emergency" ? "bg-emergency text-emergency-foreground" : "bg-primary/10 text-primary"} group-hover:scale-110 transition-transform`}>
                  <q.icon className="size-5" />
                </div>
                <div className="mt-3 font-display font-semibold text-sm text-foreground">{q.title}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{q.desc}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl container-px grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img src={doctorsImg} alt="Our medical team" className="rounded-3xl shadow-elegant w-full h-auto" loading="lazy" width={1280} height={896} />
            <div className="hidden md:block absolute -bottom-6 -right-6 glass rounded-2xl p-5 shadow-elegant max-w-[220px]">
              <div className="font-display font-bold text-2xl text-primary">38+ years</div>
              <div className="text-xs text-muted-foreground mt-1">of mission healthcare in Matiri</div>
            </div>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">About St Orsola</p>
            <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold">A mission hospital built on care.</h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              Founded as a faith-based mission, St Orsola Hospital serves the people of Matiri and beyond
              with modern medicine, devoted nursing and community outreach. We believe quality healthcare
              is a human right.
            </p>
            <div className="mt-8 grid sm:grid-cols-3 gap-4">
              {[
                { t: "Mission", d: "Quality, compassionate care for all." },
                { t: "Vision", d: "A healthier, hopeful community." },
                { t: "Values", d: "Faith, integrity, excellence." },
              ].map((b) => (
                <div key={b.t} className="rounded-2xl border border-border p-4 bg-card">
                  <div className="font-display font-semibold text-foreground">{b.t}</div>
                  <div className="text-sm text-muted-foreground mt-1">{b.d}</div>
                </div>
              ))}
            </div>
            <Link to="/about" className="mt-8 inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
              Learn more about us <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-16 bg-gradient-to-br from-primary/5 via-accent/5 to-secondary">
        <div className="mx-auto max-w-7xl container-px grid grid-cols-2 md:grid-cols-5 gap-8">
          <StatCounter target={120000} label="Patients Served" />
          <StatCounter target={45} label="Specialists" />
          <StatCounter target={183} label="Beds Capacity" />
          <StatCounter target={38} label="Years of Service" />
          <StatCounter target={9502} label="Successful Surgeries" />
        </div>
      </section>

      {/* DEPARTMENTS */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl container-px">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">Departments</p>
            <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold">Comprehensive care under one roof</h2>
            <p className="mt-4 text-muted-foreground">From everyday checkups to complex surgeries, our specialized departments deliver excellence.</p>
          </div>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {departments.map((d) => (
              <Link
                key={d.name}
                to="/departments"
                className="group rounded-2xl border border-border bg-card p-5 hover:shadow-elegant hover:border-primary/40 transition-all"
              >
                <div className="size-12 grid place-items-center rounded-xl bg-gradient-to-br from-primary to-primary-glow text-primary-foreground group-hover:scale-110 transition-transform">
                  <d.icon className="size-5" />
                </div>
                <div className="mt-4 font-display font-semibold">{d.name}</div>
                <div className="mt-2 text-xs text-primary inline-flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  Explore <ArrowRight className="size-3" />
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/departments" className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 font-semibold hover:bg-primary-glow transition-colors">
              View all departments <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-20 md:py-28 bg-secondary/40">
        <div className="mx-auto max-w-7xl container-px grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">Why Choose Us</p>
            <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold">Six promises we live by every day.</h2>
            <p className="mt-4 text-muted-foreground">A patient-first hospital where compassion meets clinical excellence.</p>
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {whyUs.map((w) => (
                <div key={w.title} className="rounded-2xl bg-card p-5 border border-border hover:shadow-soft transition-shadow">
                  <div className="size-10 grid place-items-center rounded-lg bg-accent/15 text-accent">
                    <w.icon className="size-5" />
                  </div>
                  <div className="mt-3 font-display font-semibold">{w.title}</div>
                  <div className="text-sm text-muted-foreground mt-1">{w.desc}</div>
                </div>
              ))}
            </div>
          </div>
          <img src={careImg} alt="Compassionate nursing care" className="rounded-3xl shadow-elegant w-full h-auto" loading="lazy" width={1280} height={896} />
        </div>
      </section>

      {/* DOCTORS */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl container-px">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">Our Specialists</p>
              <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold">Meet our doctors</h2>
            </div>
            <Link to="/doctors" className="text-primary font-semibold inline-flex items-center gap-2 hover:gap-3 transition-all">
              View all <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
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
                  <Link to="/appointment" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
                    Book appointment <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="mx-auto max-w-7xl container-px">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">Testimonials</p>
            <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold">Stories from our patients</h2>
          </div>
          <div className="mt-12 grid md:grid-cols-3 gap-5">
            {testimonials.map((t) => (
              <div key={t.name} className="rounded-3xl bg-card border border-border p-6 shadow-soft">
                <Quote className="size-7 text-accent" />
                <p className="mt-4 text-foreground/90 leading-relaxed">{t.text}</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="size-10 rounded-full bg-gradient-to-br from-primary to-accent grid place-items-center text-primary-foreground font-bold">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWS */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl container-px">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">News & Health Tips</p>
              <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold">Latest from St Orsola</h2>
            </div>
          </div>
          <div className="mt-10 grid md:grid-cols-3 gap-5">
            {news.map((n) => (
              <article key={n.title} className="group rounded-3xl overflow-hidden bg-card border border-border hover:shadow-elegant transition-all">
                <div className="aspect-video bg-gradient-to-br from-primary via-primary-glow to-accent relative">
                  <div className="absolute bottom-3 left-3 rounded-full bg-white/90 text-primary px-3 py-1 text-xs font-semibold">{n.date}</div>
                </div>
                <div className="p-5">
                  <h3 className="font-display font-semibold text-lg group-hover:text-primary transition-colors">{n.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{n.excerpt}</p>
                  <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    Read more <ArrowRight className="size-3.5" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section className="py-16 border-t border-border">
        <div className="mx-auto max-w-7xl container-px">
          <p className="text-center text-xs uppercase tracking-[0.3em] text-muted-foreground">Insurance & Partners</p>
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 items-center">
            {["SHA", "Jubilee", "AAR", "Britam", "Madison", "ICEA"].map((p) => (
              <div key={p} className="text-center font-display font-bold text-xl text-muted-foreground hover:text-primary transition-colors">
                {p}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl container-px">
          <div className="rounded-3xl overflow-hidden relative bg-gradient-to-br from-primary via-primary-glow to-accent text-primary-foreground p-10 md:p-16 shadow-elegant">
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 80% 20%, white 0%, transparent 40%)" }} />
            <div className="relative grid lg:grid-cols-[2fr,1fr] gap-8 items-center">
              <div>
                <h2 className="font-display text-3xl md:text-5xl font-bold">Need to see a doctor today?</h2>
                <p className="mt-4 opacity-90 max-w-xl">Walk-in or schedule online. Our team is ready to help you and your family.</p>
              </div>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                <Link to="/appointment" className="rounded-full bg-white text-primary px-6 py-3 font-semibold hover:scale-[1.02] transition-transform inline-flex items-center gap-2">
                  <Calendar className="size-4" /> Book Now
                </Link>
                <a href="tel:+255000000000" className="rounded-full bg-emergency text-emergency-foreground px-6 py-3 font-semibold hover:scale-[1.02] transition-transform inline-flex items-center gap-2">
                  <PhoneCall className="size-4" /> Call Emergency
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LOCATION & DIRECTIONS */}
<section className="py-16 border-t border-border bg-muted/30">
  <div className="mx-auto max-w-7xl container-px">
    <div className="grid md:grid-cols-2 gap-10 items-center">
      
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-primary font-semibold">
          Hospital Location
        </p>

        <h2 className="mt-3 text-3xl md:text-4xl font-display font-bold">
          Visit St. Orsola Catholic Hospital Matiri
        </h2>

        <p className="mt-5 text-muted-foreground leading-relaxed">
          The hospital is located along the 
          <span className="font-semibold text-foreground"> Meru – Ena Road</span>. 
          Branch at 
          <span className="font-semibold text-foreground"> Kithaga Junction</span>, 
          where you will find the hospital signboard.
        </p>

        <p className="mt-4 text-muted-foreground leading-relaxed">
          Follow the murram road for approximately 
          <span className="font-semibold text-foreground"> 1 Kilometre</span> 
          to reach the hospital premises.
        </p>

        <div className="mt-6 flex flex-wrap gap-4">
          <div className="px-4 py-3 rounded-2xl bg-background shadow-sm border border-border">
            <p className="text-sm text-muted-foreground">Main Road</p>
            <p className="font-semibold">Meru – Ena Road</p>
          </div>

          <div className="px-4 py-3 rounded-2xl bg-background shadow-sm border border-border">
            <p className="text-sm text-muted-foreground">Branch Point</p>
            <p className="font-semibold">Kithaga Stopover</p>
          </div>

          <div className="px-4 py-3 rounded-2xl bg-background shadow-sm border border-border">
            <p className="text-sm text-muted-foreground">Distance</p>
            <p className="font-semibold">1 Km Murram Road</p>
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-3xl border border-border shadow-lg bg-background p-8">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5" />

        <div className="relative z-10">
          <h3 className="text-2xl font-bold font-display">
            Direction Guide
          </h3>

          <div className="mt-6 space-y-5">
            <div className="flex gap-4">
              <div className="h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                1
              </div>
              <div>
                <p className="font-semibold">Use Meru – Ena Road</p>
                <p className="text-sm text-muted-foreground">
                  Travel along the main Meru – Ena highway.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                2
              </div>
              <div>
                <p className="font-semibold">Branch at Kithaga, at the junction</p>
                <p className="text-sm text-muted-foreground">
                  Follow the hospital signboard at the stopover.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                3
              </div>
              <div>
                <p className="font-semibold">Follow the Murram Road</p>
                <p className="text-sm text-muted-foreground">
                  Continue for about 1Km to reach the hospital.
                </p>
              </div>
            </div>
          </div>

          <button className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-primary px-6 py-3 text-primary-foreground font-semibold shadow-md hover:scale-105 transition-transform">
            📍 Get Directions →
          </button>
        </div>
      </div>
    </div>
  </div>
</section>
    </SiteLayout>
  );
}
