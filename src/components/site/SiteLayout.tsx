import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { FloatingActions } from "./FloatingActions";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

export function PageHero({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary-glow to-accent text-primary-foreground">
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, white 0%, transparent 40%), radial-gradient(circle at 80% 80%, white 0%, transparent 40%)" }} />
      <div className="relative mx-auto max-w-7xl container-px py-20 md:py-28">
        {eyebrow && <p className="text-xs uppercase tracking-[0.3em] opacity-80 mb-4">{eyebrow}</p>}
        <h1 className="font-display text-4xl md:text-6xl font-bold max-w-3xl leading-[1.05]">{title}</h1>
        {subtitle && <p className="mt-5 text-base md:text-lg max-w-2xl opacity-90">{subtitle}</p>}
      </div>
    </section>
  );
}
