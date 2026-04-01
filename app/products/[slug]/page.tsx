import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductCard } from "@/components/commerce/product-card";
import { ProductGallery } from "@/components/commerce/product-gallery";
import { ProductPurchasePanel } from "@/components/commerce/product-purchase-panel";
import { RecommendationStrip } from "@/components/commerce/recommendation-strip";
import { GlassCard } from "@/components/ui/glass-card";
import { getProductBySlug, getRelatedProducts } from "@/lib/mock-data";

type ProductDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product not found",
    };
  }

  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product.id);

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 md:px-6">
      <div className="grid gap-6 lg:grid-cols-[1fr,0.92fr]">
        <ProductGallery name={product.name} images={product.images} />
        <ProductPurchasePanel product={product} />
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.95fr,1.05fr]">
        <GlassCard className="space-y-5 p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">Product details</p>
          <div className="space-y-3">
            <h2 className="font-display text-3xl font-semibold">Why athletes keep this in rotation</h2>
            <p className="text-sm leading-7 text-foreground/68">{product.description}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <p className="text-sm font-medium text-foreground">Materials</p>
              <ul className="mt-3 space-y-2 text-sm text-foreground/68">
                {product.materials.map((material) => (
                  <li key={material}>• {material}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Benefits</p>
              <ul className="mt-3 space-y-2 text-sm text-foreground/68">
                {product.benefits.map((benefit) => (
                  <li key={benefit}>• {benefit}</li>
                ))}
              </ul>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="space-y-5 p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">Reviews + delivery</p>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-[22px] border border-white/10 p-4">
              <p className="font-display text-5xl font-semibold">{product.rating.toFixed(1)}</p>
              <p className="mt-2 text-sm text-foreground/68">{product.reviewCount} verified ratings</p>
              <p className="mt-4 text-sm leading-7 text-foreground/64">
                “Exceptional fit, especially around the shoulders and waist. Feels premium straight
                out of the packaging.”
              </p>
            </div>
            <div className="rounded-[22px] border border-white/10 p-4">
              <p className="text-sm font-medium text-foreground">Delivery promise</p>
              <div className="mt-4 space-y-3 text-sm text-foreground/68">
                <p>Express dispatch within 24 hours on all stocked items.</p>
                <p>Free shipping above $150 and easy exchange on sizing.</p>
                <p>Carbon-aware packaging and premium unboxing presentation.</p>
              </div>
            </div>
          </div>
        </GlassCard>
      </div>

      <RecommendationStrip productId={product.id} />

      <section className="space-y-6">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-foreground/45">Related products</p>
          <h2 className="mt-2 font-display text-4xl font-semibold">Complete the kit</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {relatedProducts.map((relatedProduct) => (
            <ProductCard key={relatedProduct.id} product={relatedProduct} />
          ))}
        </div>
      </section>
    </div>
  );
}
