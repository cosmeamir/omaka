import { Suspense } from "react";
import { BuilderClient } from "@/components/builder-client";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export const metadata = {
  title: "Construtor de Néon | Omaka",
  description: "Personalize texto, cor, tamanho e extras com preview em tempo real e preço imediato.",
};

export default function BuilderPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <Suspense fallback={<div className="flex flex-1 items-center justify-center">A carregar...</div>}>
        <BuilderClient />
      </Suspense>
      <Footer />
    </div>
  );
}
