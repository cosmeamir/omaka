import { create } from "zustand";
import { persist } from "zustand/middleware";
import { defaultPricingConfig } from "@/lib/pricing";
import type { ExtraKey, PricingBreakdown } from "@/lib/pricing";
import { sizeOptions } from "@/lib/data";

export type BuilderState = {
  text: string;
  fontId: string;
  color: string;
  multicolor: boolean;
  sizeId: string;
  extras: ExtraKey[];
  logoUrl?: string;
  backdropId: string;
  customWidthCm?: number;
  ledLengthM: number;
  priceTotal: number;
  breakdown?: PricingBreakdown;
  powerOn: boolean;
  currency: string;
};

const defaultState: BuilderState = {
  text: "Omaka Studio",
  fontId: "neon",
  color: "#ff4d8d",
  multicolor: false,
  sizeId: "medium",
  extras: [],
  backdropId: "/backdrops/living-room.jpg",
  ledLengthM: sizeOptions.find((option) => option.id === "medium")?.targetMeters ?? 1,
  priceTotal: 0,
  powerOn: true,
  currency: "AOA",
};

export const useBuilderStore = create<BuilderState & {
  update: (values: Partial<BuilderState>) => void;
  reset: () => void;
}>(
  persist(
    (set) => ({
      ...defaultState,
      update: (values) => set((state) => ({ ...state, ...values })),
      reset: () => set({ ...defaultState }),
    }),
    { name: "builder-state" },
  ),
);
