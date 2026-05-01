import { Bell, Search, Settings } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function AppHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border/60 bg-background/80 px-4 backdrop-blur-md md:px-6">
      <SidebarTrigger />
      <div className="flex-1 min-w-0">
        <h1 className="truncate text-lg font-semibold text-foreground md:text-xl">{title}</h1>
        {subtitle && <p className="truncate text-xs text-muted-foreground">{subtitle}</p>}
      </div>

      <div className="hidden lg:block w-72">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Cari produk, pesanan, pelanggan…" className="h-10 rounded-xl pl-9 bg-muted/60 border-transparent focus-visible:bg-background" />
        </div>
      </div>

      <Button variant="ghost" size="icon" className="relative rounded-xl">
        <Bell className="h-5 w-5" />
        <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[var(--gold)] ring-2 ring-background" />
      </Button>
      <Button variant="ghost" size="icon" className="rounded-xl">
        <Settings className="h-5 w-5" />
      </Button>

      <div className="flex items-center gap-3 rounded-xl pl-2">
        <Avatar className="h-9 w-9 ring-2 ring-[var(--gold)]/40">
          <AvatarFallback className="bg-primary text-primary-foreground text-xs font-semibold">AH</AvatarFallback>
        </Avatar>
        <div className="hidden text-right md:block">
          <div className="text-sm font-semibold leading-tight">Ahmad Hilal</div>
          <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Super Admin</div>
        </div>
      </div>
    </header>
  );
}
