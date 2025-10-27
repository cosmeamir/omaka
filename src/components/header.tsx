import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/container";
import { ThemeToggle } from "@/components/theme-toggle";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/60 bg-[#050506]/80 backdrop-blur">
      <Container className="flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold uppercase tracking-[0.3em]">
          <span className="h-3 w-3 rounded-full bg-neon-pink shadow-glow" /> Omaka Neon
        </Link>
        <nav className="flex items-center gap-3">
          <Button asChild variant="ghost" className="hidden md:flex">
            <Link href="#como-funciona">Como funciona</Link>
          </Button>
          <Button asChild variant="ghost" className="hidden md:flex">
            <Link href="#exemplos">Exemplos</Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link href="/builder">Abrir o construtor</Link>
          </Button>
          <ThemeToggle />
        </nav>
      </Container>
    </header>
  );
}
