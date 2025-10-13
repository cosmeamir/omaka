"use client";

import { sizeOptions } from "@/lib/data";
import { useBuilderStore } from "@/lib/store";
import { Input } from "@/components/ui/input";
import { useMemo } from "react";

export function SizeSelector() {
  const { sizeId, customWidthCm, update } = useBuilderStore((state) => ({
    sizeId: state.sizeId,
    customWidthCm: state.customWidthCm,
    update: state.update,
  }));

  const selected = useMemo(
    () => sizeOptions.find((option) => option.id === sizeId) ?? sizeOptions[0],
    [sizeId],
  );

  return (
    <div className="space-y-4">
      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Tamanho</p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {sizeOptions.map((option) => (
          <button
            key={option.id}
            type="button"
            className={`rounded-2xl border px-4 py-4 text-left transition hover:border-neon-blue/70 ${
              option.id === sizeId
                ? "border-neon-blue/70 bg-slate-900/70 shadow-[0_15px_60px_rgba(74,213,255,0.25)]"
                : "border-slate-800/70 bg-slate-900/40"
            }`}
            onClick={() => update({ sizeId: option.id })}
            aria-pressed={option.id === sizeId}
          >
            <p className="text-base font-semibold text-slate-100">{option.label}</p>
            <p className="text-xs text-slate-400">
              {option.widthCm} cm largura · {option.heightCm} cm altura
            </p>
            <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-slate-500">
              Led alvo: {option.targetMeters.toFixed(2)} m
            </p>
          </button>
        ))}
      </div>
      {selected.id === "custom" && (
        <div className="space-y-2">
          <label htmlFor="customWidth" className="text-xs uppercase tracking-[0.3em] text-slate-400">
            Largura desejada (cm)
          </label>
          <Input
            id="customWidth"
            type="number"
            min={30}
            max={400}
            value={customWidthCm ?? 120}
            onChange={(event) => update({ customWidthCm: Number(event.target.value) })}
          />
        </div>
      )}
    </div>
  );
}
