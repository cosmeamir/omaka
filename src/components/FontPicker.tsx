"use client";

import { fonts } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { useBuilderStore } from "@/lib/store";
import { useMemo } from "react";

const fontStyles = fonts.reduce<Record<string, string>>((acc, font) => {
  acc[font.id] = `@import url('https://fonts.googleapis.com/css2?family=${font.googleFont}&display=swap');`;
  return acc;
}, {});

export function FontPicker() {
  const { fontId, update } = useBuilderStore((state) => ({
    fontId: state.fontId,
    update: state.update,
  }));

  const styleTag = useMemo(
    () => fontStyles[fontId] ?? fontStyles[fonts[0].id],
    [fontId],
  );

  return (
    <div className="space-y-3">
      <style>{styleTag}</style>
      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Fonte</p>
      <div className="grid max-h-[260px] grid-cols-1 gap-3 overflow-y-auto pr-1 sm:grid-cols-2">
        {fonts.map((font) => (
          <button
            key={font.id}
            type="button"
            onClick={() => update({ fontId: font.id })}
            className={`flex flex-col rounded-2xl border px-4 py-3 text-left transition hover:border-neon-pink/80 hover:shadow-glow ${
              fontId === font.id
                ? "border-neon-pink/80 bg-slate-900/80 shadow-glow"
                : "border-slate-800/80 bg-slate-900/40"
            }`}
          >
            <span className="text-xs text-slate-400">{font.category}</span>
            <span
              className="mt-2 text-lg text-slate-100"
              style={{ fontFamily: `'${font.name}', cursive` }}
            >
              {font.name}
            </span>
          </button>
        ))}
      </div>
      <Button variant="ghost" onClick={() => update({ fontId: fonts[0].id })}>
        Repor fonte
      </Button>
    </div>
  );
}
