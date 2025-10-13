import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-950">
      <Header />
      <main className="flex flex-1 flex-col items-center justify-center gap-4 text-center text-slate-200">
        <h1 className="text-4xl font-semibold">Página não encontrada</h1>
        <p className="max-w-md text-sm text-slate-400">
          O néon que procuras não foi encontrado. Volta ao construtor e cria algo brilhante!
        </p>
        <Link href="/builder" className="text-neon-pink underline">
          Ir para o Construtor
        </Link>
      </main>
      <Footer />
    </div>
  );
}
