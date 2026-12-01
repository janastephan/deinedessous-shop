import type { ReactNode } from "react";

/**
 * Preis und Kaufbutton in einer Zeile: direkt am Button steht, was die
 * aktuelle Auswahl kostet.
 */
export function BuyPrice({ amount, unit, note, children }: { amount: string; unit?: string | undefined; note?: string | undefined; children: ReactNode }) {
  return (
    <div data-testid="buy-price" className="mt-6 flex flex-wrap items-center justify-end gap-x-6 gap-y-3 rounded-lg border border-border bg-card p-4">
      <div className="text-right">
        <p className="text-2xl font-medium leading-none" aria-live="polite">
          {amount}
          {unit && <span className="ml-1 text-sm font-normal text-muted-foreground">/ {unit}</span>}
        </p>
        {note && <p className="mt-1 text-xs text-muted-foreground">{note}</p>}
      </div>
      {children}
    </div>
  );
}
