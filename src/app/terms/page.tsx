export const metadata = {
  title: "Termos de Utilização | Omaka Neon",
};

export default function TermsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl space-y-6 px-6 py-16 text-slate-200">
      <h1 className="text-4xl font-semibold">Termos de Utilização</h1>
      <p>
        Ao utilizares o construtor de néon aceitas que se trata de uma demonstração estática, fornecida
        "tal como está", sem garantias de disponibilidade contínua ou armazenamento em servidor.
      </p>
      <section className="space-y-3">
        <h2 className="text-2xl font-semibold text-slate-100">Uso permitido</h2>
        <p>
          Podes criar, exportar e partilhar mockups para fins pessoais ou comerciais. O conteúdo gerado
          deve respeitar a legislação de Angola e os direitos de terceiros.
        </p>
      </section>
      <section className="space-y-3">
        <h2 className="text-2xl font-semibold text-slate-100">Responsabilidade</h2>
        <p>
          A Omaka não se responsabiliza por perdas de dados guardados localmente nem por falhas causadas
          por navegadores incompatíveis. Em caso de dúvida entra em contacto através de
          <a href="mailto:hello@omakaneon.co" className="text-neon-pink underline">
            hello@omakaneon.co
          </a>
          .
        </p>
      </section>
    </main>
  );
}
