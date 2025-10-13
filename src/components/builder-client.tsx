"use client";

import { useCallback, useMemo, useRef } from "react";
import { useBuilderStore } from "@/lib/store";
import { NeonCanvas } from "@/components/NeonCanvas";
import { ControlsPanel } from "@/components/ControlsPanel";
import { backdrops, fonts, sizeOptions } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { formatCurrency } from "@/lib/utils";
import { toPng } from "html-to-image";
import Image from "next/image";

export function BuilderClient() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const state = useBuilderStore();
  const { update } = state;

  const currentFont = useMemo(() => fonts.find((font) => font.id === state.fontId) ?? fonts[0], [state.fontId]);
  const handleMeasure = useCallback(
    ({ ledLengthM }: { width: number; height: number; ledLengthM: number }) => {
      update({ ledLengthM });
    },
    [update],
  );

  const handleExport = useCallback(async () => {
    if (!canvasRef.current) return;
    const dataUrl = await toPng(canvasRef.current, { cacheBust: true });
    const link = document.createElement("a");
    link.download = `omaka-neon-${Date.now()}.png`;
    link.href = dataUrl;
    link.click();
  }, []);

  const onBackdropUpload = async (file: File) => {
    const reader = new FileReader();
    return await new Promise<string>((resolve) => {
      reader.onload = () => resolve(reader.result as string);
      reader.readAsDataURL(file);
    });
  };

  const sizeLabel = useMemo(() => sizeOptions.find((option) => option.id === state.sizeId)?.label ?? "Medium", [
    state.sizeId,
  ]);

  return (
    <main className="flex flex-1 flex-col gap-8 bg-gradient-to-br from-[#050506] via-slate-950 to-black pb-16 pt-10">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 lg:flex-row">
        <div className="flex-1 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-semibold text-slate-100">Constrói o teu néon perfeito</h1>
              <p className="text-sm text-slate-400">
                Fonte {currentFont.name} · {sizeLabel} · {formatCurrency(Math.round(state.priceTotal || 0), state.currency)}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Switch
                checked={state.powerOn}
                onCheckedChange={(value) => update({ powerOn: value })}
                aria-label="Ligar/desligar néon"
              />
              <span className="text-xs uppercase tracking-[0.3em] text-slate-400">Power</span>
            </div>
          </div>
          <div ref={canvasRef} className="relative">
            <NeonCanvas
              text={state.text}
              fontFamily={currentFont.googleFont}
              color={state.color}
              multicolor={state.multicolor}
              size={{ widthCm: "100", heightCm: "40" }}
              letterSpacing={2}
              lineHeight={1.2}
              logoSvg={state.logoUrl}
              powerOn={state.powerOn}
              background={state.backdropId}
              onMeasure={handleMeasure}
            />
            <div className="absolute inset-x-0 bottom-0 flex justify-center gap-3 p-4">
              {backdrops.map((backdrop) => (
                <button
                  key={backdrop.id}
                  type="button"
                  onClick={() => update({ backdropId: backdrop.src })}
                  className={`relative h-16 w-24 overflow-hidden rounded-xl border transition ${
                    backdrop.src === state.backdropId
                      ? "border-neon-blue shadow-[0_15px_40px_rgba(74,213,255,0.3)]"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image src={backdrop.src} alt={backdrop.name} fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              onClick={() => {
                const design = JSON.stringify(state);
                localStorage.setItem(`omaka-design-${Date.now()}`, design);
              }}
            >
              Guardar design
            </Button>
            <Button
              variant="ghost"
              onClick={async () => {
                const shareUrl = `${window.location.origin}/design/${state.text
                  .toLowerCase()
                  .replace(/[^a-z0-9]+/g, "-")}`;
                if (navigator.share) {
                  await navigator.share({
                    title: "Omaka Neon",
                    url: shareUrl,
                  });
                } else {
                  await navigator.clipboard.writeText(shareUrl);
                }
              }}
            >
              Partilhar link
            </Button>
          </div>
        </div>
        <aside className="w-full max-w-xl rounded-3xl border border-slate-800/70 bg-slate-900/40 p-6 backdrop-blur lg:w-96">
          <ControlsPanel onBackdropUpload={onBackdropUpload} onExport={handleExport} />
        </aside>
      </section>
    </main>
  );
}
