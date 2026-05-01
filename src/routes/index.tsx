import { createFileRoute } from "@tanstack/react-router";
import { DollarSign, ShoppingBag, Users, Package } from "lucide-react";
import { AppHeader } from "@/components/layout/AppHeader";
import { KPICard } from "@/components/dashboard/KPICard";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { CategoryDonut } from "@/components/dashboard/CategoryDonut";
import { RecentOrders } from "@/components/dashboard/RecentOrders";
import { LowStockWidget } from "@/components/dashboard/LowStockWidget";
import { formatRupiah } from "@/lib/format";

export const Route = createFileRoute("/")({
  component: Dashboard,
});

function Dashboard() {
  return (
    <>
      <AppHeader title="Dashboard Overview" subtitle="Ringkasan operasional toko hari ini" />
      <div className="space-y-6 p-4 md:p-6">
        {/* Hero */}
        <div className="relative overflow-hidden rounded-2xl bg-[var(--gradient-hero)] p-6 text-primary-foreground shadow-[var(--shadow-card)] md:p-8">
          <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[var(--gold)]/20 blur-3xl" />
          <div className="absolute -bottom-16 right-1/3 h-40 w-40 rounded-full bg-[var(--primary-glow)]/30 blur-3xl" />
          <div className="relative">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary-foreground/70">Selamat datang kembali</p>
            <h2 className="mt-2 text-2xl font-bold md:text-3xl">Halo, Pak Ahmad 👋</h2>
            <p className="mt-1 max-w-lg text-sm text-primary-foreground/80">
              Toko ADA HILAL berjalan lancar. Ada <span className="font-semibold text-[var(--gold)]">24 pesanan baru</span> menunggu diproses hari ini.
            </p>
          </div>
        </div>

        {/* KPI grid */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <KPICard label="Total Pendapatan Hari Ini" value={formatRupiah(2450000)} delta={12.5} icon={DollarSign} tone="primary" />
          <KPICard label="Pesanan Masuk Hari Ini" value="24 Pesanan" delta={8.2} icon={ShoppingBag} tone="gold" hint="6 pesanan baru" />
          <KPICard label="Produk Aktif" value="156 Produk" delta={-2.1} icon={Package} tone="success" hint="3 produk hampir habis" />
          <KPICard label="Pelanggan Baru" value="42 Pelanggan" delta={14.7} icon={Users} tone="primary" hint="Bulan ini (Mei 2026)" />
        </div>

        {/* Charts */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2"><RevenueChart /></div>
          <CategoryDonut />
        </div>

        {/* Bottom */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2"><RecentOrders /></div>
          <LowStockWidget />
        </div>
      </div>
    </>
  );
}
