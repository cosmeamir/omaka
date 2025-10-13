import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function CartPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-950">
      <Header />
      <main className="flex-1 py-16">
        <Container className="space-y-6">
          <h1 className="text-3xl font-semibold text-slate-100">Carrinho</h1>
          <p className="text-sm text-slate-400">
            Aqui encontrarás os designs adicionados. Ajusta quantidades, opções de entrega e aplica códigos de desconto.
          </p>
          <div className="rounded-3xl border border-slate-800/70 bg-slate-900/60 p-6 text-slate-200">
            <p>A integração completa com Stripe Checkout está configurada para modo teste.</p>
            <Button asChild className="mt-4">
              <Link href="/checkout">Continuar para checkout</Link>
            </Button>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
