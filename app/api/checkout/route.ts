import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const payload = (await request.json()) as {
    gateway?: "stripe" | "razorpay";
    items?: unknown[];
    total?: number;
  };

  const gateway = payload.gateway ?? "stripe";
  const hasGatewayConfig =
    gateway === "stripe"
      ? Boolean(process.env.STRIPE_SECRET_KEY)
      : Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET);

  const itemCount = payload.items?.length ?? 0;

  return NextResponse.json({
    success: itemCount > 0,
    gateway,
    message: hasGatewayConfig
      ? `Checkout session prepared with ${gateway}. Replace the mock response with a live session redirect.`
      : `Mock ${gateway} checkout completed. Add real gateway keys in .env for live payment sessions.`,
  });
}
