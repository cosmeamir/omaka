import Image from "next/image";
import { examples } from "@/lib/data";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

export function GalleryExamples() {
  return (
    <section className="py-20" id="exemplos">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6">
        <header className="max-w-2xl space-y-3">
          <p className="text-xs uppercase tracking-[0.4em] text-neon-blue">Inspiração</p>
          <h2 className="text-3xl font-semibold text-slate-100">
            Alguns dos designs que os clientes criaram com o Construtor de Néon Omaka.
          </h2>
        </header>
        <div className="grid gap-6 md:grid-cols-3">
          {examples.map((example) => (
            <Card key={example.id} className="overflow-hidden p-0">
              <div className="relative h-64 w-full">
                <Image
                  src={example.image}
                  alt={example.title}
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              </div>
              <div className="space-y-2 p-6">
                <CardTitle>{example.title}</CardTitle>
                <CardDescription>{example.description}</CardDescription>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
