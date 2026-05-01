import { Link } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { products } from "@/data/mock";
import { AlertTriangle, ChevronRight } from "lucide-react";

export function LowStockWidget() {
  const low = products.filter((p) => p.stok <= p.minStok).slice(0, 5);
  return (
    <Card className="p-6 shadow-[var(--shadow-soft)]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
            <AlertTriangle className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-base font-semibold">Stok Menipis</h3>
            <p className="text-xs text-muted-foreground">{low.length} produk perlu restok</p>
          </div>
        </div>
        <Button asChild variant="ghost" size="sm" className="text-primary">
          <Link to="/inventory">Kelola <ChevronRight className="ml-1 h-3.5 w-3.5" /></Link>
        </Button>
      </div>

      <ul className="mt-4 space-y-3">
        {low.map((p) => (
          <li key={p.productId} className="flex items-center gap-3 rounded-xl border border-border/60 bg-muted/30 p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-[var(--gold)]/20 text-xs font-bold text-primary">
              {p.merek.slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{p.nama}</p>
              <p className="text-xs text-muted-foreground">Min. {p.minStok} {p.satuan}</p>
            </div>
            <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${
              p.stok === 0 ? "bg-destructive text-destructive-foreground" : "bg-warning/20 text-warning-foreground"
            }`}>
              {p.stok} {p.satuan}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
