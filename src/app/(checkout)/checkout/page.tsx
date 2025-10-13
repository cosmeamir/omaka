import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Container } from "@/components/container";

export default function CheckoutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-950">
      <Header />
      <main className="flex-1 py-16">
        <Container className="space-y-6">
          <h1 className="text-3xl font-semibold text-slate-100">Checkout Stripe</h1>
          <p className="text-sm text-slate-400">
            Esta página redireciona o cliente para o Stripe Checkout (modo teste) com recolha de morada e portes
            configuráveis. Configura as chaves em <code>.env</code> e atualiza o endpoint <code>/api/orders</code>.
          </p>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
