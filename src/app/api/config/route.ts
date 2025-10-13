import { NextResponse } from "next/server";
import { fonts, colors, backdrops, sizeOptions } from "@/lib/data";
import { defaultPricingConfig } from "@/lib/pricing";

export async function GET() {
  return NextResponse.json({
    fonts,
    colors,
    backdrops,
    sizes: sizeOptions,
    pricing: defaultPricingConfig,
  });
}
