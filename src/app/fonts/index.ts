import { Inter, Montserrat, Bebas_Neue } from "next/font/google";

export const bodyFont = Inter({ subsets: ["latin"], variable: "--font-body" });
export const headingFont = Bebas_Neue({ subsets: ["latin"], weight: "400", variable: "--font-heading" });
export const accentFont = Montserrat({ subsets: ["latin"], variable: "--font-accent" });
