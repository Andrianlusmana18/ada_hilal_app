import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import { AppHeader } from "@/components/layout/AppHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { products } from "@/data/mock";
import { formatRupiah } from "@/lib/format";

export const Route = createFileRoute("/products")({
  component: ProductsPage,
});

function ProductsPage() {
  const [q, setQ] = useState("");
  const [kategori, setKategori] = useState("all");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("terbaru");

  const filtered = useMemo(() => {
    let list = products.filter((p) =>
      (kategori === "all" || p.kategori === kategori) &&
      (status === "all" ||
        (status === "aktif" && p.isActive) ||
        (status === "nonaktif" && !p.isActive) ||
        (status === "habis" && p.stok === 0) ||
        (status === "menipis" && p.stok > 0 && p.stok <= p.minStok)) &&
      (q === "" || p.nama.toLowerCase().includes(q.toLowerCase()) || p.merek.toLowerCase().includes(q.toLowerCase())),
    );
    if (sort === "terlaris") list = [...list].sort((a, b) => b.totalTerjual - a.totalTerjual);
    if (sort === "stok") list = [...list].sort((a, b) => a.stok - b.stok);
    return list;
  }, [q, kategori, status, sort]);

  return (
    <>
      <AppHeader title="Manajemen Produk" subtitle={`${filtered.length} dari ${products.length} produk`} />
      <div className="space-y-5 p-4 md:p-6">
        {/* Filters */}
        <Card className="flex flex-col gap-3 p-4 shadow-[var(--shadow-soft)] md:flex-row md:items-center md:p-5">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari nama produk atau SKU…" className="h-11 rounded-xl pl-9 bg-muted/40 border-transparent" />
          </div>
          <div className="grid grid-cols-3 gap-2 md:flex">
            <Select value={kategori} onValueChange={setKategori}>
              <SelectTrigger className="h-11 rounded-xl"><SelectValue placeholder="Kategori" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Kategori</SelectItem>
                <SelectItem value="Sembako">Sembako</SelectItem>
                <SelectItem value="Makanan">Makanan</SelectItem>
                <SelectItem value="Minuman">Minuman</SelectItem>
                <SelectItem value="Bumbu">Bumbu</SelectItem>
                <SelectItem value="Kebersihan">Kebersihan</SelectItem>
              </SelectContent>
            </Select>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger className="h-11 rounded-xl"><SelectValue placeholder="Status" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Status</SelectItem>
                <SelectItem value="aktif">Aktif</SelectItem>
                <SelectItem value="nonaktif">Nonaktif</SelectItem>
                <SelectItem value="habis">Stok Habis</SelectItem>
                <SelectItem value="menipis">Stok Menipis</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sort} onValueChange={setSort}>
              <SelectTrigger className="h-11 rounded-xl"><SelectValue placeholder="Urutkan" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="terbaru">Terbaru</SelectItem>
                <SelectItem value="terlaris">Terlaris</SelectItem>
                <SelectItem value="stok">Stok Terendah</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button className="h-11 rounded-xl bg-[var(--gold)] font-semibold text-[var(--gold-foreground)] shadow-[var(--shadow-gold)] hover:bg-[var(--gold)]/90">
            <Plus className="mr-1.5 h-4 w-4" /> Tambah Produk Baru
          </Button>
        </Card>

        {/* Table */}
        <Card className="overflow-hidden p-0 shadow-[var(--shadow-soft)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-sm">
              <thead className="bg-muted/40">
                <tr className="text-left text-[11px] uppercase tracking-wider text-muted-foreground">
                  <th className="px-5 py-3 font-medium w-10">#</th>
                  <th className="px-3 py-3 font-medium">Produk</th>
                  <th className="px-3 py-3 font-medium">Merek</th>
                  <th className="px-3 py-3 font-medium">Kategori</th>
                  <th className="px-3 py-3 font-medium">Harga</th>
                  <th className="px-3 py-3 font-medium">Stok</th>
                  <th className="px-3 py-3 font-medium">Status</th>
                  <th className="px-3 py-3 font-medium text-right">Pendapatan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {filtered.map((p, idx) => (
                  <tr key={p.productId} className="hover:bg-muted/30">
                    <td className="px-5 py-4 text-xs font-semibold text-muted-foreground">{String(idx + 1).padStart(2, "0")}</td>
                    <td className="px-3 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary/15 to-[var(--gold)]/15 text-xs font-bold text-primary">
                          {p.merek.slice(0, 2).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <div className="truncate font-medium">{p.nama}</div>
                          <div className="text-xs text-muted-foreground">SKU: {p.productId}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-4 text-muted-foreground">{p.merek}</td>
                    <td className="px-3 py-4">
                      <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium">{p.kategori}</span>
                    </td>
                    <td className="px-3 py-4 font-semibold">{formatRupiah(p.hargaJual)}</td>
                    <td className="px-3 py-4">
                      <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${
                        p.stok === 0 ? "bg-destructive/10 text-destructive"
                          : p.stok <= p.minStok ? "bg-warning/15 text-warning-foreground"
                          : "bg-success/10 text-success"
                      }`}>
                        {p.stok} {p.satuan}
                      </span>
                    </td>
                    <td className="px-3 py-4"><Switch checked={p.isActive} /></td>
                    <td className="px-3 py-4 text-right font-semibold">{formatRupiah(p.totalPendapatan, { compact: true })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-border/60 bg-muted/30 px-5 py-3 text-xs text-muted-foreground">
            <span>Menampilkan {filtered.length} dari {products.length} produk</span>
            <div className="flex gap-1">
              <Button size="sm" variant="ghost" disabled>‹</Button>
              <Button size="sm" variant="ghost" className="bg-primary text-primary-foreground hover:bg-primary/90">1</Button>
              <Button size="sm" variant="ghost">2</Button>
              <Button size="sm" variant="ghost">›</Button>
            </div>
          </div>
        </Card>
      </div>
    </>
  );
}
