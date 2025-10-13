import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Container } from "@/components/container";
import { notFound } from "next/navigation";
async function fetchOrder(id: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/orders/${id}`, {
    cache: "no-store",
  });
  if (!res.ok) return null;
  return res.json();
}

export default async function OrderDetailPage({ params }: { params: { id: string } }) {
  const order = await fetchOrder(params.id);

  if (!order) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-950">
      <Header />
      <main className="flex-1 py-16">
        <Container className="space-y-6">
          <h1 className="text-3xl font-semibold text-slate-100">Pedido #{order.id}</h1>
          <div className="rounded-3xl border border-slate-800/70 bg-slate-900/60 p-6 text-sm text-slate-300">
            <p>Status: {order.status}</p>
            <p>Valor: {order.amountFormatted}</p>
            <p>Última atualização: {new Date(order.updatedAt ?? order.createdAt).toLocaleString()}</p>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
