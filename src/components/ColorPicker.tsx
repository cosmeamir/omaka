"use client";

import { colors } from "@/lib/data";
import { useBuilderStore } from "@/lib/store";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useId } from "react";

export function ColorPicker() {
  const colorInputId = useId();
  const { color, multicolor, update } = useBuilderStore((state) => ({
    color: state.color,
    multicolor: state.multicolor,
    update: state.update,
  }));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Cor</p>
        <div className="flex items-center gap-2">
          <Switch
            id={`${colorInputId}-multi`}
            checked={multicolor}
            onCheckedChange={(value) => update({ multicolor: value })}
          />
          <Label htmlFor={`${colorInputId}-multi`} className="text-xs uppercase tracking-wide">
            Multicolor
          </Label>
        </div>
      </div>
      <div className="grid grid-cols-6 gap-3">
        {colors.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => update({ color: preset.value, multicolor: false })}
            className={`flex h-12 w-12 items-center justify-center rounded-full border-2 transition ${
              color === preset.value && !multicolor
                ? "border-slate-100 shadow-glow"
                : "border-transparent"
            }`}
            style={{ boxShadow: color === preset.value ? `0 0 15px ${preset.value}` : undefined }}
            aria-label={`Selecionar cor ${preset.name}`}
          >
            <span className="sr-only">{preset.name}</span>
            <span className="h-9 w-9 rounded-full" style={{ backgroundColor: preset.value }} />
          </button>
        ))}
      </div>
      <div className="space-y-2">
        <Label htmlFor={colorInputId}>Personalizar</Label>
        <input
          id={colorInputId}
          type="color"
          className="h-12 w-full cursor-pointer rounded-xl border border-slate-800/80 bg-slate-900/80"
          value={color}
          onChange={(event) => update({ color: event.target.value, multicolor: false })}
          aria-label="Selecionar cor personalizada"
        />
      </div>
    </div>
  );
}
