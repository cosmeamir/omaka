import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { calculatePrice, defaultPricingConfig } from "@/lib/pricing";
import { Resend } from "resend";

export const runtime = "nodejs";

const quoteSchema = z.object({
  email: z.string().email().optional(),
  design: z.object({
    text: z.string(),
    fontId: z.string(),
    color: z.string(),
    multicolor: z.boolean(),
    sizeId: z.string(),
    ledLengthM: z.number(),
    extras: z.array(z.string()).default([]),
    previewUrl: z.string().optional(),
  }),
});

export async function POST(request: NextRequest) {
  const body = await request.json();
  const parsed = quoteSchema.parse(body);

  const breakdown = calculatePrice(defaultPricingConfig, {
    ledLengthM: parsed.design.ledLengthM,
    sizeKey: parsed.design.sizeId,
    fontKey: parsed.design.fontId,
    colorMode: parsed.design.multicolor ? "multicolor" : "single",
    extras: parsed.design.extras as any,
    currency: defaultPricingConfig.currency,
  });

  if (parsed.email && process.env.RESEND_API_KEY) {
    try {
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        to: parsed.email,
        from: process.env.RESEND_FROM ?? "studio@omaka.co",
        subject: "Orçamento Omaka Neon",
        html: `<p>Total estimado: <strong>${breakdown.total.toFixed(2)} ${breakdown.currency}</strong></p>`,
      });
    } catch (error) {
      console.error("Erro ao enviar email de orçamento", error);
    }
  }

  return NextResponse.json({
    breakdown,
    message: "Orçamento gerado",
  });
}
