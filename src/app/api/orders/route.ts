import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { prisma } from "@/lib/prisma";
import { calculatePrice, defaultPricingConfig, extraKeys } from "@/lib/pricing";
import { z } from "zod";

export const runtime = "nodejs";

const stripeSecret = process.env.STRIPE_SECRET_KEY ?? "";
const stripe = stripeSecret ? new Stripe(stripeSecret, { apiVersion: "2023-10-16" }) : null;

const orderSchema = z.object({
  designId: z.string(),
  email: z.string().email(),
  ledLengthM: z.number(),
  sizeId: z.string(),
  fontId: z.string(),
  multicolor: z.boolean(),
  extras: z.array(z.enum(extraKeys)).default([]),
});

export async function POST(request: NextRequest) {
  const body = await request.json();
  const parsed = orderSchema.parse(body);
  const origin = process.env.NEXT_PUBLIC_BASE_URL ?? request.nextUrl.origin;
  const zeroDecimalCurrencies = new Set(["aoa", "jpy", "krw"]);

  const breakdown = calculatePrice(defaultPricingConfig, {
    ledLengthM: parsed.ledLengthM,
    sizeKey: parsed.sizeId,
    fontKey: parsed.fontId,
    colorMode: parsed.multicolor ? "multicolor" : "single",
    extras: parsed.extras as any,
    currency: defaultPricingConfig.currency,
  });

  const order = await prisma.order.create({
    data: {
      designId: parsed.designId,
      amountKz: Math.round(breakdown.total),
      currency: breakdown.currency,
    },
  });

  if (stripe) {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      success_url: `${origin}/orders/${order.id}`,
      cancel_url: `${origin}/cart`,
      customer_email: parsed.email,
      currency: breakdown.currency.toLowerCase(),
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: breakdown.currency.toLowerCase(),
            product_data: {
              name: "Custom Neon Omaka",
            },
            unit_amount: Math.round(
              breakdown.total * (zeroDecimalCurrencies.has(breakdown.currency.toLowerCase()) ? 1 : 100),
            ),
          },
        },
      ],
      shipping_address_collection: { allowed_countries: ["AO", "PT", "US"] },
    });

    await prisma.order.update({
      where: { id: order.id },
      data: { stripeSessionId: session.id },
    });

    return NextResponse.json({ orderId: order.id, checkoutUrl: session.url });
  }

  return NextResponse.json({ orderId: order.id });
}
