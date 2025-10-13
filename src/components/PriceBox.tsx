import { formatCurrency } from "@/lib/utils";
import type { PricingBreakdown } from "@/lib/pricing";

export function PriceBox({ breakdown }: { breakdown?: PricingBreakdown }) {
  if (!breakdown) {
    return (
      <div className="rounded-3xl border border-slate-800/70 bg-slate-900/60 p-6">
        <p className="text-sm text-slate-400">Configura o teu néon para ver o preço estimado.</p>
      </div>
    );
  }

  const currency = breakdown.currency;

  return (
    <div className="space-y-4 rounded-3xl border border-slate-800/70 bg-slate-900/60 p-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Preço estimado</p>
        <p className="mt-2 text-3xl font-semibold text-slate-100">
          {formatCurrency(Math.round(breakdown.total), currency)}
        </p>
      </div>
      <dl className="space-y-2 text-sm text-slate-300">
        <div className="flex items-center justify-between">
          <dt>Comprimento LED</dt>
          <dd>{breakdown.ledLength.toFixed(2)} m</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt>Base</dt>
          <dd>{formatCurrency(Math.round(breakdown.base), currency)}</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt>Margem</dt>
          <dd>{formatCurrency(Math.round(breakdown.margin), currency)}</dd>
        </div>
        {breakdown.extras.length > 0 && (
          <div>
            <dt className="text-xs uppercase tracking-[0.3em] text-slate-500">Extras</dt>
            <ul className="mt-1 space-y-1 text-xs text-slate-400">
              {breakdown.extras.map((extra) => (
                <li key={extra.key} className="flex justify-between">
                  <span>{extra.key}</span>
                  <span>{formatCurrency(extra.amount, currency)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="flex items-center justify-between">
          <dt>IVA</dt>
          <dd>{formatCurrency(Math.round(breakdown.tax), currency)}</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt>Portes</dt>
          <dd>{formatCurrency(Math.round(breakdown.shipping), currency)}</dd>
        </div>
      </dl>
    </div>
  );
}
