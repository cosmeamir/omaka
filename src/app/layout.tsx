import type { Metadata } from "next";
import { bodyFont, headingFont } from "@/app/fonts";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/toaster";
import { ToastProvider } from "@/components/ui/use-toast";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Omaka Neon Studio",
  description:
    "Construa o seu néon personalizado com glow realista, cálculo de preço automático e checkout em segundos.",
  keywords: [
    "custom neon",
    "neon sign",
    "builder",
    "omaka",
    "angola",
  ],
  metadataBase: new URL("https://example.com"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-PT" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-[#050506] text-slate-100 antialiased",
          bodyFont.variable,
          headingFont.variable,
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <ToastProvider>
            {children}
            <Toaster />
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
