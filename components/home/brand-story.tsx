import Image from "next/image";

import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";

export function BrandStory() {
  return (
    <section className="grid gap-6 lg:grid-cols-[0.92fr,1.08fr] lg:items-center">
      <GlassCard className="overflow-hidden p-3">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[28px]">
          <Image
            src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80"
            alt="Brand story campaign"
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover"
          />
        </div>
      </GlassCard>
      <GlassCard className="space-y-8 p-6 md:p-8">
        <SectionHeading
          eyebrow="Brand Story"
          title="Precision for the athlete, restraint for the aesthete."
          description="Muscularity Fitness is imagined as a luxury performance brand that borrows clarity from product design, softness from editorial fashion, and discipline from high-performance training spaces."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { title: "Fabric lab", description: "Soft-touch technical textiles with premium structure and recovery." },
            { title: "D2C focus", description: "Designed around high-intent paths, rapid add-to-cart flows, and frictionless checkout." },
            { title: "Visual system", description: "Frosted surfaces, luminous gradients, and subtle motion throughout the storefront." },
          ].map((item) => (
            <div key={item.title} className="rounded-[22px] border border-white/10 p-4">
              <h3 className="font-display text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-foreground/68">{item.description}</p>
            </div>
          ))}
        </div>
      </GlassCard>
    </section>
  );
}
