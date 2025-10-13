"use client";

import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FontPicker } from "@/components/FontPicker";
import { ColorPicker } from "@/components/ColorPicker";
import { SizeSelector } from "@/components/SizeSelector";
import { BackdropPicker } from "@/components/BackdropPicker";
import { PriceBox } from "@/components/PriceBox";
import { useBuilderStore } from "@/lib/store";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { calculatePrice, defaultPricingConfig, extraKeys } from "@/lib/pricing";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { formatCurrency } from "@/lib/utils";
import { useToast } from "@/components/ui/use-toast";

const extrasMeta: Record<string, { label: string; description: string }> = {
  dimmer: { label: "Dimmer", description: "Controle de intensidade" },
  acrilico_fosco: { label: "Acrílico fosco", description: "Difusor translúcido" },
  remoto_rgb: { label: "Remoto RGB", description: "Controlador multicolor" },
  instalacao: { label: "Instalação", description: "Equipa Omaka instala" },
  suporte: { label: "Suporte", description: "Suporte metálico" },
};

export function ControlsPanel({
  onBackdropUpload,
  onExport,
}: {
  onBackdropUpload?: (file: File) => Promise<string>;
  onExport?: () => Promise<void>;
}) {
  const router = useRouter();
  const { toast } = useToast();
  const state = useBuilderStore();
  const { update } = state;

  useEffect(() => {
    const breakdown = calculatePrice(defaultPricingConfig, {
      ledLengthM: Math.max(state.ledLengthM, 0.4),
      sizeKey: state.sizeId,
      fontKey: state.fontId,
      colorMode: state.multicolor ? "multicolor" : "single",
      extras: state.extras,
      currency: state.currency,
    });
    update({ priceTotal: breakdown.total, breakdown });
  }, [state.ledLengthM, state.sizeId, state.fontId, state.multicolor, state.extras, state.currency, update]);

  const toggleExtra = (extra: (typeof extraKeys)[number]) => {
    if (state.extras.includes(extra)) {
      update({ extras: state.extras.filter((item) => item !== extra) });
    } else {
      update({ extras: [...state.extras, extra] });
    }
  };

  const handleAddToCart = () => {
    toast({
      title: "Adicionado ao carrinho",
      description: `${formatCurrency(Math.round(state.priceTotal), state.currency)} – pronto para checkout`,
    });
    router.push("/cart");
  };

  const handleQuote = async () => {
    toast({
      title: "Pedido de orçamento",
      description: "Enviaremos detalhes por email em instantes.",
    });
  };

  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Texto & Logo</p>
        <Textarea
          value={state.text}
          onChange={(event) => update({ text: event.target.value })}
          placeholder="Escreve o teu texto néon. Usa Enter para nova linha."
        />
        <div className="flex flex-col gap-2">
          <Label htmlFor="logo-upload">Upload Logo (SVG/PNG)</Label>
          <Input
            id="logo-upload"
            type="file"
            accept="image/svg+xml,image/png"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (!file) return;
              const reader = new FileReader();
              reader.onload = () => update({ logoUrl: reader.result as string });
              if (file.type === "image/svg+xml") {
                reader.readAsText(file);
              } else {
                reader.readAsDataURL(file);
              }
            }}
          />
        </div>
      </section>

      <FontPicker />
      <ColorPicker />
      <SizeSelector />
      <BackdropPicker onUpload={onBackdropUpload} />

      <section className="space-y-3">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Extras</p>
        <div className="grid gap-3">
          {extraKeys.map((extra) => (
            <button
              key={extra}
              type="button"
              className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left transition ${
                state.extras.includes(extra)
                  ? "border-neon-pink/70 bg-slate-900/70 shadow-glow"
                  : "border-slate-800/70 bg-slate-900/40"
              }`}
              onClick={() => toggleExtra(extra)}
            >
              <div>
                <p className="text-sm font-semibold text-slate-100">{extrasMeta[extra]?.label ?? extra}</p>
                <p className="text-xs text-slate-400">{extrasMeta[extra]?.description}</p>
              </div>
              <Switch checked={state.extras.includes(extra)} onCheckedChange={() => toggleExtra(extra)} />
            </button>
          ))}
        </div>
      </section>

      <PriceBox breakdown={state.breakdown} />

      <div className="grid gap-3">
        <Button size="lg" onClick={handleAddToCart}>
          Adicionar ao carrinho
        </Button>
        <Button size="lg" variant="outline" onClick={handleQuote}>
          Pedir orçamento
        </Button>
        <Button
          size="lg"
          variant="ghost"
          onClick={async () => {
            await onExport?.();
            toast({ title: "Mockup gerado", description: "Confere a pasta downloads." });
          }}
        >
          Gerar Mockup (PNG)
        </Button>
      </div>
    </div>
  );
}
