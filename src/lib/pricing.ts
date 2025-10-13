import { z } from "zod";

export const extraKeys = [
  "dimmer",
  "acrilico_fosco",
  "remoto_rgb",
  "instalacao",
  "suporte",
] as const;

export type ExtraKey = (typeof extraKeys)[number];

export const pricingConfigSchema = z.object({
  baseRatePerMeter: z.number().positive(),
  sizeMultipliers: z.record(z.string(), z.number().positive()),
  fontMultipliers: z.record(z.string(), z.number().positive()),
  colorMultipliers: z.object({
    single: z.number().positive(),
    multicolor: z.number().positive(),
  }),
  extras: z.record(z.enum(extraKeys).catch(z.never()), z.number().nonnegative()).default({}),
  shippingBase: z.number().nonnegative(),
  iva: z.number().min(0).max(0.3),
  currency: z.string().default("AOA"),
  margin: z.number().min(0).max(1).default(0.2),
  discount: z.number().min(0).max(0.5).default(0),
});

export type PricingConfig = z.infer<typeof pricingConfigSchema>;

export const pricingInputSchema = z.object({
  ledLengthM: z.number().nonnegative(),
  sizeKey: z.string(),
  fontKey: z.string(),
  colorMode: z.enum(["single", "multicolor"]),
  extras: z.array(z.enum(extraKeys)).default([]),
  currency: z.string().default("AOA"),
});

export type PricingInput = z.infer<typeof pricingInputSchema>;

export type PricingBreakdown = {
  ledLength: number;
  base: number;
  sizeMultiplier: number;
  fontMultiplier: number;
  colorMultiplier: number;
  extras: { key: ExtraKey; amount: number }[];
  subtotal: number;
  margin: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  currency: string;
};

export const calculatePrice = (config: PricingConfig, input: PricingInput): PricingBreakdown => {
  const parsedConfig = pricingConfigSchema.parse(config);
  const parsedInput = pricingInputSchema.parse(input);

  const base = parsedInput.ledLengthM * parsedConfig.baseRatePerMeter;
  const sizeMultiplier = parsedConfig.sizeMultipliers[parsedInput.sizeKey] ?? 1;
  const fontMultiplier = parsedConfig.fontMultipliers[parsedInput.fontKey] ?? 1;
  const colorMultiplier = parsedConfig.colorMultipliers[parsedInput.colorMode];

  const extras = parsedInput.extras.map((key) => ({
    key,
    amount: parsedConfig.extras[key] ?? 0,
  }));

  const extrasTotal = extras.reduce((acc, item) => acc + item.amount, 0);

  const subtotal = base * sizeMultiplier * fontMultiplier * colorMultiplier + extrasTotal;
  const margin = subtotal * parsedConfig.margin;
  const discounted = subtotal + margin;
  const discount = discounted * parsedConfig.discount;
  const withDiscount = discounted - discount;
  const shipping = parsedConfig.shippingBase;
  const tax = withDiscount * parsedConfig.iva;
  const total = withDiscount + tax + shipping;

  return {
    ledLength: parsedInput.ledLengthM,
    base,
    sizeMultiplier,
    fontMultiplier,
    colorMultiplier,
    extras,
    subtotal,
    margin,
    discount,
    shipping,
    tax,
    total,
    currency: parsedInput.currency ?? parsedConfig.currency,
  };
};

export const defaultPricingConfig: PricingConfig = {
  baseRatePerMeter: 25000,
  sizeMultipliers: {
    mini: 0.85,
    xs: 0.9,
    small: 1,
    medium: 1.2,
    large: 1.45,
    custom: 1.6,
  },
  fontMultipliers: {
    default: 1,
    script: 1.15,
    condensed: 0.95,
    logo: 1.4,
  },
  colorMultipliers: {
    single: 1,
    multicolor: 1.25,
  },
  extras: {
    dimmer: 8000,
    acrilico_fosco: 5000,
    remoto_rgb: 12000,
    instalacao: 15000,
    suporte: 9000,
  },
  shippingBase: 7000,
  iva: 0.14,
  currency: "AOA",
  margin: 0.2,
  discount: 0,
};
