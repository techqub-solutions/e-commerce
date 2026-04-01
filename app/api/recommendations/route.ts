import { NextRequest, NextResponse } from "next/server";

import { getRecommendedProducts } from "@/lib/mock-data";

export async function GET(request: NextRequest) {
  const productId = request.nextUrl.searchParams.get("productId");
  const products = getRecommendedProducts(productId ?? "");

  return NextResponse.json({
    products,
    rationale:
      "Recommendations are ranked by collection similarity, category overlap, shared performance badges, and complementary palette signals.",
  });
}
