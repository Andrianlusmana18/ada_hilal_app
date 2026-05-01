import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { revenueLast7Days } from "@/data/mock";
import { formatRupiah } from "@/lib/format";

const periods = ["7 Hari", "30 Hari", "3 Bulan"] as const;

export function RevenueChart() {
  const [period, setPeriod] = useState<(typeof periods)[number]>("7 Hari");

  return (
    <Card className="overflow-hidden p-6 shadow-[var(--shadow-soft)]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold">Pendapatan 7 Hari Terakhir</h3>
          <p className="text-xs text-muted-foreground">Tren pertumbuhan penjualan minggu ini</p>
        </div>
        <div className="flex gap-1 rounded-xl bg-muted p-1">
          {periods.map((p) => (
            <Button
              key={p}
              size="sm"
              variant="ghost"
              onClick={() => setPeriod(p)}
              className={`h-8 rounded-lg px-3 text-xs font-medium ${
                period === p ? "bg-background text-foreground shadow-sm" : "text-muted-foreground"
              }`}
            >
              {p}
            </Button>
          ))}
        </div>
      </div>

      <div className="mt-4 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={revenueLast7Days} margin={{ top: 10, right: 8, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="thisWeekFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.45 0.11 155)" stopOpacity={0.4} />
                <stop offset="100%" stopColor="oklch(0.45 0.11 155)" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="lastWeekFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.78 0.14 78)" stopOpacity={0.3} />
                <stop offset="100%" stopColor="oklch(0.78 0.14 78)" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.01 140)" vertical={false} />
            <XAxis dataKey="date" stroke="oklch(0.5 0.02 160)" fontSize={11} axisLine={false} tickLine={false} />
            <YAxis
              stroke="oklch(0.5 0.02 160)"
              fontSize={11}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => formatRupiah(v as number, { compact: true })}
            />
            <Tooltip
              contentStyle={{
                background: "oklch(1 0 0)",
                border: "1px solid oklch(0.92 0.01 140)",
                borderRadius: 12,
                fontSize: 12,
                boxShadow: "0 8px 24px oklch(0.2 0.04 160 / 0.08)",
              }}
              formatter={(v: number) => formatRupiah(v)}
            />
            <Area
              type="monotone"
              dataKey="lastWeek"
              name="Minggu Lalu"
              stroke="oklch(0.78 0.14 78)"
              strokeWidth={2}
              fill="url(#lastWeekFill)"
            />
            <Area
              type="monotone"
              dataKey="thisWeek"
              name="Minggu Ini"
              stroke="oklch(0.36 0.09 155)"
              strokeWidth={2.5}
              fill="url(#thisWeekFill)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
