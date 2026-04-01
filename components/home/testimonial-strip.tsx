import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { StarRating } from "@/components/ui/star-rating";
import type { Testimonial } from "@/lib/types";

type TestimonialStripProps = {
  testimonials: Testimonial[];
};

export function TestimonialStrip({ testimonials }: TestimonialStripProps) {
  return (
    <section className="space-y-8">
      <SectionHeading
        eyebrow="Testimonials"
        title="Proof that the polish carries through"
        description="Designed to give the storefront social confidence right where shoppers are deciding whether the premium is worth it."
      />
      <div className="grid gap-5 lg:grid-cols-3">
        {testimonials.map((testimonial) => (
          <GlassCard key={testimonial.id} className="space-y-5 p-6">
            <StarRating rating={testimonial.rating} />
            <p className="text-lg leading-8 text-foreground/78">“{testimonial.quote}”</p>
            <div>
              <p className="font-medium">{testimonial.name}</p>
              <p className="text-sm text-foreground/55">{testimonial.role}</p>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
