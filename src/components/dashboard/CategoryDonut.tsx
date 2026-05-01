import { Card } from "@/components/ui/card";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { categoryShare } from "@/data/mock";

const COLORS = [
  "oklch(0.36 0.09 155)",
  "oklch(0.78 0.14 78)",
  "oklch(0.55 0.13 155)",
  "oklch(0.62 0.13 195)",
  "oklch(0.65 0.18 30)",
];

export function CategoryDonut() {
  const total = categoryShare.reduce((s, c) => s + c.value, 0);
  const top = categoryShare[0];
  const topPct = Math.round((top.value / total) * 100);

  return (
    <Card className="p-6 shadow-[var(--shadow-soft)]">
      <h3 className="text-base font-semibold">Kategori Terlaris</h3>
      <p className="text-xs text-muted-foreground">Distribusi penjualan per kategori</p>

      <div className="mt-2 grid grid-cols-[1fr_auto] items-center gap-4">
        <div className="relative h-44">
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={categoryShare}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={75}
                paddingAngle={3}
                dataKey="value"
                stroke="none"
              >
                {categoryShare.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "oklch(1 0 0)",
                  border: "1px solid oklch(0.92 0.01 140)",
                  borderRadius: 12,
                  fontSize: 12,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold leading-none">{topPct}%</span>
            <span className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground">{top.name}</span>
          </div>
        </div>

        <ul className="space-y-2 text-sm">
          {categoryShare.map((c, i) => (
            <li key={c.name} className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: COLORS[i] }} />
              <span className="text-muted-foreground">{c.name}</span>
              <span className="ml-auto font-semibold">{c.value}%</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
