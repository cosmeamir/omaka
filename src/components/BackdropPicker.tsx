"use client";

import Image from "next/image";
import { backdrops } from "@/lib/data";
import { useBuilderStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { ChangeEvent } from "react";

export function BackdropPicker({ onUpload }: { onUpload?: (file: File) => Promise<string> }) {
  const { backdropId, update } = useBuilderStore((state) => ({
    backdropId: state.backdropId,
    update: state.update,
  }));

  const handleUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (onUpload) {
      const url = await onUpload(file);
      update({ backdropId: url });
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Plano de Fundo</p>
        <label className="text-xs font-semibold text-neon-blue hover:underline">
          <input type="file" accept="image/*" hidden onChange={handleUpload} />
          Upload
        </label>
      </div>
      <div className="grid grid-cols-4 gap-3">
        {backdrops.map((backdrop) => (
          <button
            key={backdrop.id}
            type="button"
            className={`relative overflow-hidden rounded-2xl border transition focus:outline-none focus:ring-2 focus:ring-neon-blue ${
              backdropId === backdrop.src
                ? "border-neon-blue shadow-[0_15px_40px_rgba(74,213,255,0.25)]"
                : "border-transparent"
            }`}
            onClick={() => update({ backdropId: backdrop.src })}
          >
            <span className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <Image src={backdrop.src} alt={backdrop.name} width={220} height={160} className="h-full w-full object-cover" />
            <span className="absolute bottom-2 left-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
              {backdrop.name}
            </span>
          </button>
        ))}
      </div>
      <Button variant="ghost" onClick={() => update({ backdropId: backdrops[0].src })}>
        Repor fundo
      </Button>
    </div>
  );
}
