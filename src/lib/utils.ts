import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatCurrency = (value: number, currency = "AOA") =>
  new Intl.NumberFormat("pt-PT", {
    style: "currency",
    currency,
    currencyDisplay: "code",
    maximumFractionDigits: currency === "AOA" ? 0 : 2,
  }).format(value);

export const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
