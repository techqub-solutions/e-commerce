import Image from "next/image";
import Link from "next/link";

import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Collection } from "@/lib/types";

type CollectionGridProps = {
  collections: Collection[];
};

export function CollectionGrid({ collections }: CollectionGridProps) {
  return (
    <section className="space-y-8">
      <SectionHeading
        eyebrow="Collections"
        title="Performance uniforms for every mode"
        description="From oversized pump covers to sculpt leggings and hard-case carry, each collection is built with a sharp visual identity and clear purchase path."
      />
      <div className="grid gap-5 lg:grid-cols-3">
        {collections.map((collection) => (
          <Link key={collection.id} href={collection.href}>
            <GlassCard className="group relative overflow-hidden p-3 transition duration-500 hover:-translate-y-1">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[26px]">
                <Image
                  src={collection.image}
                  alt={collection.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${collection.accent}`} />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <p className="text-xs uppercase tracking-[0.3em] text-white/75">Featured edit</p>
                  <h3 className="mt-2 font-display text-3xl font-semibold">{collection.title}</h3>
                  <p className="mt-3 max-w-sm text-sm leading-7 text-white/72">{collection.description}</p>
                </div>
              </div>
            </GlassCard>
          </Link>
        ))}
      </div>
    </section>
  );
}
