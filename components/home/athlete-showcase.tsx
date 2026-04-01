import Image from "next/image";

import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Athlete } from "@/lib/types";

type AthleteShowcaseProps = {
  athletes: Athlete[];
};

export function AthleteShowcase({ athletes }: AthleteShowcaseProps) {
  return (
    <section className="space-y-8">
      <SectionHeading
        eyebrow="Athletes + Creators"
        title="Faces that build culture, not just clicks"
        description="A premium ambassador strip inspired by the best creator-led D2C brands, tuned for social proof and retention."
      />
      <div className="grid gap-5 md:grid-cols-3">
        {athletes.map((athlete) => (
          <GlassCard key={athlete.id} className="overflow-hidden p-3">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[24px]">
              <Image src={athlete.image} alt={athlete.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-white/5" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="text-xs uppercase tracking-[0.3em] text-white/70">{athlete.specialty}</p>
                <h3 className="mt-2 font-display text-3xl font-semibold">{athlete.name}</h3>
                <p className="mt-2 text-sm text-white/72">{athlete.stat}</p>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
