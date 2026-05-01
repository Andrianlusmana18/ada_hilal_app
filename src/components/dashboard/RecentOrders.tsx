import { Link } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { orders } from "@/data/mock";
import { formatRupiah } from "@/lib/format";
import { ChevronRight } from "lucide-react";

export function RecentOrders() {
  const recent = orders.slice(0, 5);
  return (
    <Card className="p-6 shadow-[var(--shadow-soft)]">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold">Pesanan Terbaru</h3>
          <p className="text-xs text-muted-foreground">5 transaksi terakhir</p>
        </div>
        <Button asChild variant="ghost" size="sm" className="text-primary">
          <Link to="/orders">Lihat Semua <ChevronRight className="ml-1 h-3.5 w-3.5" /></Link>
        </Button>
      </div>

      <div className="mt-4 -mx-2 overflow-x-auto">
        <table className="w-full min-w-[560px] text-sm">
          <thead>
            <tr className="text-left text-[11px] uppercase tracking-wider text-muted-foreground">
              <th className="px-2 pb-2 font-medium">ID Pesanan</th>
              <th className="px-2 pb-2 font-medium">Pelanggan</th>
              <th className="px-2 pb-2 font-medium">Total</th>
              <th className="px-2 pb-2 font-medium">Metode</th>
              <th className="px-2 pb-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {recent.map((o) => (
              <tr key={o.orderId} className="hover:bg-muted/40">
                <td className="px-2 py-3 font-mono text-xs font-semibold">#{o.orderId}</td>
                <td className="px-2 py-3">{o.pembeli.namaLengkap}</td>
                <td className="px-2 py-3 font-semibold">{formatRupiah(o.total)}</td>
                <td className="px-2 py-3 capitalize text-muted-foreground">{o.metodePembayaran}</td>
                <td className="px-2 py-3"><StatusBadge status={o.statusPesanan} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
