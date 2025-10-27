export const metadata = {
  title: "Política de Privacidade | Omaka Neon",
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-3xl space-y-6 px-6 py-16 text-slate-200">
      <h1 className="text-4xl font-semibold">Política de Privacidade</h1>
      <p>
        Valorizamos a tua privacidade e recolhemos apenas a informação necessária para operar o
        construtor de néon, melhorar a experiência e comunicar contigo quando solicitado.
      </p>
      <section className="space-y-3">
        <h2 className="text-2xl font-semibold text-slate-100">Dados recolhidos</h2>
        <p>
          Guardamos localmente no teu navegador os designs que crias para que possas retomá-los
          posteriormente. Nenhum destes dados é enviado para servidores da Omaka enquanto utilizares a
          versão estática hospedada em plano partilhado.
        </p>
      </section>
      <section className="space-y-3">
        <h2 className="text-2xl font-semibold text-slate-100">Contacto</h2>
        <p>
          Se precisares de atualizar ou remover alguma informação, contacta-nos via
          <a href="mailto:hello@omakaneon.co" className="text-neon-pink underline">
            hello@omakaneon.co
          </a>
          .
        </p>
      </section>
    </main>
  );
}
