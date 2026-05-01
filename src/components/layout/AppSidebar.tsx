import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  BarChart3,
  Boxes,
  MessageCircle,
  Users,
  Bell,
  Settings,
  LogOut,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const items = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard, exact: true },
  { title: "Manajemen Produk", url: "/products", icon: Package },
  { title: "Pesanan Masuk", url: "/orders", icon: ShoppingCart },
  { title: "Laporan", url: "/reports", icon: BarChart3 },
  { title: "Stok", url: "/inventory", icon: Boxes },
  { title: "Chat", url: "/chat", icon: MessageCircle },
  { title: "Pelanggan", url: "/customers", icon: Users },
  { title: "Pengaturan", url: "/settings", icon: Settings },
  { title: "Notifikasi", url: "/notifications", icon: Bell },
];

export function AppSidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isActive = (url: string, exact?: boolean) =>
    exact ? pathname === url : pathname === url || pathname.startsWith(url + "/");

  return (
    <Sidebar collapsible="icon" className="border-r-0">
      <SidebarHeader className="bg-sidebar text-sidebar-foreground">
        <Link to="/" className="flex items-center gap-3 px-2 py-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--gold)] to-[oklch(0.7_0.16_65)] font-bold text-[var(--gold-foreground)] shadow-[var(--shadow-gold)]">
            AH
          </div>
          <div className="grid leading-tight group-data-[collapsible=icon]:hidden">
            <span className="text-base font-bold tracking-wide">ADA HILAL</span>
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-sidebar-foreground/60">
              Admin Panel
            </span>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent className="bg-sidebar">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => {
                const active = isActive(item.url, item.exact);
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={active}
                      className={`h-11 rounded-xl text-sidebar-foreground/80 transition-all hover:bg-sidebar-accent hover:text-sidebar-foreground data-[active=true]:bg-[var(--gold)] data-[active=true]:text-[var(--gold-foreground)] data-[active=true]:shadow-[var(--shadow-gold)] data-[active=true]:font-semibold`}
                    >
                      <Link to={item.url}>
                        <item.icon className="h-[18px] w-[18px]" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="bg-sidebar">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton className="h-11 rounded-xl text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-foreground">
              <LogOut className="h-[18px] w-[18px]" />
              <span>Keluar</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
