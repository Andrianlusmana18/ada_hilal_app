import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface KPICardProps {
  label: string;
  value: string;
  delta?: number;
  hint?: string;
  icon: LucideIcon;
  tone?: "primary" | "gold" | "success" | "destructive";
}

const tones = {
  primary: "bg-primary/10 text-primary",
  gold: "bg-[var(--gold)]/15 text-[var(--gold-foreground)]",
  success: "bg-success/10 text-success",
  destructive: "bg-destructive/10 text-destructive",
};

export function KPICard({ label, value, delta, hint, icon: Icon, tone = "primary" }: KPICardProps) {
  const positive = (delta ?? 0) >= 0;
  return (
    <Card className="group relative overflow-hidden border-border/60 p-5 shadow-[var(--shadow-soft)] transition-all hover:shadow-[var(--shadow-card)]">
      <div className="flex items-start justify-between gap-3">
        <div className={cn("flex h-11 w-11 items-center justify-center rounded-xl", tones[tone])}>
          <Icon className="h-5 w-5" />
        </div>
        {typeof delta === "number" && (
          <span
            className={cn(
              "inline-flex items-center gap-0.5 rounded-full px-2 py-1 text-xs font-semibold",
              positive ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive",
            )}
          >
            {positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
            {Math.abs(delta)}%
          </span>
        )}
      </div>
      <div className="mt-4">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</p>
        <p className="mt-1 text-2xl font-bold tracking-tight text-foreground">{value}</p>
        {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
      </div>
    </Card>
  );
}
