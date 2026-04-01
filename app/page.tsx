import { BrandStory } from "@/components/home/brand-story";
import { AthleteShowcase } from "@/components/home/athlete-showcase";
import { CollectionGrid } from "@/components/home/collection-grid";
import { HeroSection } from "@/components/home/hero-section";
import { NewsletterBanner } from "@/components/home/newsletter-banner";
import { TestimonialStrip } from "@/components/home/testimonial-strip";
import { TrendingCarousel } from "@/components/commerce/trending-carousel";
import { athletes, collections, getTrendingProducts, testimonials } from "@/lib/mock-data";

export default function HomePage() {
  return (
    <div className="space-y-24 pb-12">
      <HeroSection />
      <div className="mx-auto max-w-7xl space-y-24 px-4 md:px-6">
        <CollectionGrid collections={collections} />
        <TrendingCarousel products={getTrendingProducts()} />
        <BrandStory />
        <AthleteShowcase athletes={athletes} />
        <TestimonialStrip testimonials={testimonials} />
      </div>
      <NewsletterBanner />
    </div>
  );
}
