import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Container } from "@/components/container";

export default function SharedDesignPage({ params }: { params: { id: string } }) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-950">
      <Header />
      <main className="flex-1 py-16">
        <Container className="space-y-6">
          <h1 className="text-3xl font-semibold text-slate-100">Design partilhado #{params.id}</h1>
          <p className="text-sm text-slate-400">
            Esta página renderiza o mockup guardado no banco de dados para partilha rápida com clientes e equipas.
          </p>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
