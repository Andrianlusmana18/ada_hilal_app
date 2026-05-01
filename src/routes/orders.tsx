import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, Filter } from "lucide-react";
import { AppHeader } from "@/components/layout/AppHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { orders } from "@/data/mock";
import { formatRupiah } from "@/lib/format";
import type { StatusPesanan } from "@/types";

export const Route = createFileRoute("/orders")({
  component: OrdersPage,
});

const tabs: { key: "all" | StatusPesanan; label: string }[] = [
  { key: "all", label: "Semua" },
  { key: "diterima", label: "Baru" },
  { key: "diproses", label: "Diproses" },
  { key: "dikirim", label: "Dikirim" },
  { key: "selesai", label: "Selesai" },
  { key: "dibatalkan", label: "Dibatalkan" },
];

function OrdersPage() {
  const [tab, setTab] = useState<(typeof tabs)[number]["key"]>("all");
  const [q, setQ] = useState("");

  const filtered = useMemo(
    () =>
      orders.filter(
        (o) =>
          (tab === "all" || o.statusPesanan === tab) &&
          (q === "" ||
            o.orderId.toLowerCase().includes(q.toLowerCase()) ||
            o.pembeli.namaLengkap.toLowerCase().includes(q.toLowerCase())),
      ),
    [tab, q],
  );

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: orders.length };
    for (const o of orders) map[o.statusPesanan] = (map[o.statusPesanan] ?? 0) + 1;
    return map;
  }, []);

  return (
    <>
      <AppHeader title="Pesanan Masuk" subtitle="Kelola dan proses pesanan pelanggan" />
      <div className="space-y-5 p-4 md:p-6">
        {/* Tabs */}
        <Card className="p-2 shadow-[var(--shadow-soft)]">
          <div className="flex gap-1 overflow-x-auto">
            {tabs.map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`group relative shrink-0 rounded-xl px-4 py-2.5 text-sm font-medium transition-all ${
                  tab === t.key ? "bg-primary text-primary-foreground shadow-[var(--shadow-soft)]" : "text-muted-foreground hover:bg-muted"
                }`}
              >
                {t.label}
                <span className={`ml-2 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  tab === t.key ? "bg-[var(--gold)] text-[var(--gold-foreground)]" : "bg-muted-foreground/10 text-muted-foreground"
                }`}>
                  {counts[t.key] ?? 0}
                </span>
              </button>
            ))}
          </div>
        </Card>

        {/* Search bar */}
        <Card className="flex flex-col gap-3 p-4 shadow-[var(--shadow-soft)] md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari ID pesanan atau nama pelanggan…" className="h-11 rounded-xl pl-9 bg-muted/40 border-transparent" />
          </div>
          <Button variant="outline" className="h-11 rounded-xl"><Filter className="mr-1.5 h-4 w-4" /> Filter</Button>
          <Button className="h-11 rounded-xl bg-[var(--gold)] font-semibold text-[var(--gold-foreground)] hover:bg-[var(--gold)]/90 shadow-[var(--shadow-gold)]">
            Terapkan Filter
          </Button>
        </Card>

        {/* Orders table */}
        <Card className="overflow-hidden p-0 shadow-[var(--shadow-soft)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-sm">
              <thead className="bg-muted/40">
                <tr className="text-left text-[11px] uppercase tracking-wider text-muted-foreground">
                  <th className="px-5 py-3 font-medium">ID Pesanan</th>
                  <th className="px-3 py-3 font-medium">Tanggal</th>
                  <th className="px-3 py-3 font-medium">Pembeli</th>
                  <th className="px-3 py-3 font-medium">Items</th>
                  <th className="px-3 py-3 font-medium">Total</th>
                  <th className="px-3 py-3 font-medium">Pembayaran</th>
                  <th className="px-3 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {filtered.map((o) => {
                  const date = new Date(o.createdAt);
                  return (
                    <tr key={o.orderId} className="hover:bg-muted/30">
                      <td className="px-5 py-4 font-mono text-xs font-bold">#{o.orderId}</td>
                      <td className="px-3 py-4 text-muted-foreground">
                        {date.toLocaleDateString("id-ID", { day: "2-digit", month: "short" })}
                        <div className="text-[11px]">{date.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })}</div>
                      </td>
                      <td className="px-3 py-4">
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-glow text-xs font-bold text-primary-foreground">
                            {o.pembeli.namaLengkap.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                          </div>
                          <div className="min-w-0">
                            <div className="truncate font-medium">{o.pembeli.namaLengkap}</div>
                            <div className="truncate text-xs text-muted-foreground">{o.pembeli.kecamatan}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-4 text-muted-foreground">{o.items.length} produk</td>
                      <td className="px-3 py-4 font-semibold">{formatRupiah(o.total)}</td>
                      <td className="px-3 py-4">
                        <div className="flex flex-col gap-1">
                          <span className="text-xs uppercase tracking-wider text-muted-foreground">{o.metodePembayaran}</span>
                          <StatusBadge status={o.statusPembayaran} type="pembayaran" />
                        </div>
                      </td>
                      <td className="px-3 py-4"><StatusBadge status={o.statusPesanan} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-border/60 bg-muted/30 px-5 py-3 text-xs text-muted-foreground">
            <span>Menampilkan 1 - {filtered.length} dari {orders.length} pesanan</span>
            <div className="flex gap-1">
              <Button size="sm" variant="ghost" disabled>‹</Button>
              <Button size="sm" variant="ghost" className="bg-primary text-primary-foreground hover:bg-primary/90">1</Button>
              <Button size="sm" variant="ghost">›</Button>
            </div>
          </div>
        </Card>
      </div>
    </>
  );
}
