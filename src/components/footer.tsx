import { Container } from "@/components/container";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#050506]/80 py-10">
      <Container className="flex flex-col gap-4 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Omaka Neon Studio. Todos os direitos reservados.</p>
        <div className="flex gap-4">
          <Link href="/privacy">Privacidade</Link>
          <Link href="/terms">Termos</Link>
          <Link href="mailto:hello@omakaneon.co">hello@omakaneon.co</Link>
        </div>
      </Container>
    </footer>
  );
}
