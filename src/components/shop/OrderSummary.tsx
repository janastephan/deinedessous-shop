import type { ReactNode } from "react";

/** Eine Position der Gesamtrechnung. */
export type OrderLine = { label: string; amount: string; note?: string };

/**
 * Gesamtrechnung über der Materialliste: alle gewählten Posten, ihr
 * Gesamtpreis und der Kaufbutton.
 */
export function OrderSummary({ lines, total, note, children }: { lines: OrderLine[]; total: string; note?: string | undefined; children: ReactNode }) {
  return (
    <div data-testid="order-summary" className="rounded-lg border border-border bg-card p-4 sm:p-6">
      <h2 className="text-xl">Gesamtrechnung</h2>
      <ul className="mt-4 divide-y divide-border border-y border-border">
        {lines.map((l) => (
          <li key={l.label} className="flex items-start justify-between gap-4 py-3 text-sm">
            <span>
              <span className="font-medium">{l.label}</span>
              {l.note && <span className="block text-xs text-muted-foreground">{l.note}</span>}
            </span>
            <span className="whitespace-nowrap">{l.amount}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap items-center justify-end gap-x-6 gap-y-3">
        <div className="text-right">
          <p className="text-xs text-muted-foreground">Gesamtbetrag</p>
          <p className="mt-1 text-2xl font-medium leading-none" aria-live="polite">{total}</p>
        </div>
        {children}
      </div>
      {note && <p className="mt-3 text-xs text-muted-foreground">{note}</p>}
    </div>
  );
}
