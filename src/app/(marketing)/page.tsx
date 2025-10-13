import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { GalleryExamples } from "@/components/GalleryExamples";
import { CheckCircle2 } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-[#050506] via-slate-950 to-black">
      <Header />
      <main className="flex-1">
        <section className="border-b border-slate-900/60 bg-[radial-gradient(circle_at_top,_rgba(255,93,162,0.18),_transparent_55%)] py-24">
          <Container className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-8">
              <p className="text-xs uppercase tracking-[0.4em] text-neon-pink">Omaka Neon Studio</p>
              <h1 className="text-4xl font-semibold leading-tight text-slate-100 md:text-5xl">
                Cria néons personalizados com preview em tempo real, preço instantâneo e checkout em minutos.
              </h1>
              <p className="text-lg text-slate-300">
                O Construtor de Néon da Omaka une design, cálculo de produção e operações num só painel. Ideal para
                lojas, bares, eventos e artistas em Angola e além-fronteiras.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link href="/builder">Criar o meu néon</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="#como-funciona">Ver como funciona</Link>
                </Button>
              </div>
              <ul className="space-y-3 text-sm text-slate-300">
                {[
                  "Glow realista com filtros SVG",
                  "50+ fontes Google com coeficiente de complexidade",
                  "Checkout Stripe em Kz ou USD",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-neon-blue" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative rounded-3xl border border-slate-900/70 bg-slate-950/60 p-6 shadow-[0_30px_120px_rgba(255,93,162,0.25)]">
              <div className="aspect-[4/3] w-full rounded-2xl bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.05),_transparent_70%)]" />
              <p className="mt-4 text-sm text-slate-400">
                Personaliza texto, cor, tamanho, extras e ambiente. Partilha mockups em segundos.
              </p>
            </div>
          </Container>
        </section>

        <section id="como-funciona" className="py-20">
          <Container className="grid gap-10 lg:grid-cols-3">
            {[
              {
                title: "Desenha",
                description:
                  "Escreve o texto, faz upload do logo, escolhe fontes e cores. Vê o glow a reagir instantaneamente.",
              },
              {
                title: "Calcula",
                description:
                  "O algoritmo estima o comprimento de LED, aplica margens, extras e mostra o preço em Kz ou USD.",
              },
              {
                title: "Encomenda",
                description:
                  "Guarda o design, partilha com a equipa, envia orçamento por email ou segue para checkout Stripe.",
              },
            ].map((step, index) => (
              <div key={step.title} className="rounded-3xl border border-slate-800/60 bg-slate-900/50 p-6">
                <span className="text-xs uppercase tracking-[0.4em] text-slate-500">Passo {index + 1}</span>
                <h3 className="mt-4 text-xl font-semibold text-slate-100">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{step.description}</p>
              </div>
            ))}
          </Container>
        </section>

        <GalleryExamples />

        <section className="border-t border-slate-900/80 bg-slate-950/60 py-20">
          <Container className="grid gap-12 md:grid-cols-2">
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.3em] text-neon-blue">FAQ</p>
              <h2 className="text-3xl font-semibold text-slate-100">Perguntas frequentes</h2>
              <div className="space-y-3 text-sm text-slate-300">
                <details className="rounded-2xl border border-slate-800/60 bg-slate-900/50 p-4">
                  <summary className="cursor-pointer text-base font-semibold text-slate-100">
                    Como é calculado o preço?
                  </summary>
                  <p className="mt-2 text-sm text-slate-300">
                    Medimos o comprimento do texto/logotipo em SVG, multiplicamos pela taxa base por metro e
                    aplicamos multiplicadores de tamanho, fonte e cor, além dos extras selecionados.
                  </p>
                </details>
                <details className="rounded-2xl border border-slate-800/60 bg-slate-900/50 p-4">
                  <summary className="cursor-pointer text-base font-semibold text-slate-100">
                    Posso usar outra moeda?
                  </summary>
                  <p className="mt-2 text-sm text-slate-300">
                    Sim, o modo admin permite alternar entre Kz e USD e ajustar margens, IVA e portes.
                  </p>
                </details>
                <details className="rounded-2xl border border-slate-800/60 bg-slate-900/50 p-4">
                  <summary className="cursor-pointer text-base font-semibold text-slate-100">
                    Oferecem instalação?
                  </summary>
                  <p className="mt-2 text-sm text-slate-300">
                    Claro! Adiciona o extra de instalação e a equipa Omaka agenda a montagem no local.
                  </p>
                </details>
              </div>
            </div>
            <div className="space-y-6 rounded-3xl border border-slate-800/60 bg-slate-900/50 p-6">
              <h3 className="text-2xl font-semibold text-slate-100">Pronto para iluminar o teu espaço?</h3>
              <p className="text-sm text-slate-300">
                O builder é gratuito e não requer conta. Salva quantos designs quiseres e volta mais tarde para
                finalizar.
              </p>
              <Button asChild size="lg">
                <Link href="/builder">Abrir o Construtor</Link>
              </Button>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </div>
  );
}
