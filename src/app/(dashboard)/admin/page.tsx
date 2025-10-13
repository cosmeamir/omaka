import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Container } from "@/components/container";
import { pricingConfigSchema, defaultPricingConfig } from "@/lib/pricing";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Admin | Omaka",
};

export default async function AdminPage() {
  const session = await auth();
  if (!session || session.user?.role !== "ADMIN") {
    redirect("/api/auth/signin");
  }

  const pricing = pricingConfigSchema.parse(defaultPricingConfig);

  return (
    <div className="flex min-h-screen flex-col bg-slate-950">
      <Header />
      <main className="flex-1 py-16">
        <Container className="space-y-6">
          <h1 className="text-3xl font-semibold text-slate-100">Painel Administrativo</h1>
          <p className="text-sm text-slate-400">
            Gere fontes, presets de cor, regras de preço, pedidos e exporta fichas técnicas em PDF.
          </p>
          <section className="rounded-3xl border border-slate-800/70 bg-slate-900/60 p-6">
            <h2 className="text-xl font-semibold text-slate-100">Regras de preço atuais</h2>
            <pre className="mt-4 whitespace-pre-wrap rounded-2xl bg-slate-950/80 p-4 text-xs text-slate-300">
{JSON.stringify(pricing, null, 2)}
            </pre>
          </section>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
