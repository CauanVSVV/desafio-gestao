import { Calculator, Package, TrendingUp } from "lucide-react";
import { NavLink } from "@/components/NavLink";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const items = [
  {
    title: "Cálculo de Comissão",
    url: "/",
    icon: TrendingUp,
    description: "Vendedores",
  },
  {
    title: "Controle de Estoque",
    url: "/estoque",
    icon: Package,
    description: "Movimentação",
  },
  {
    title: "Cálculo de Juros",
    url: "/juros",
    icon: Calculator,
    description: "Diários",
  },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";

  return (
    <Sidebar className={collapsed ? "w-16" : "w-64"} collapsible="icon">
      <SidebarContent>
        <div
          className={
            collapsed
              ? "p-1 border-b border-border flex justify-center"
              : "p-4 border-b border-border"
          }
        >
          {!collapsed && (
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-base">
                  SG
                </span>
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  Sistema de Gestão
                </h2>
                <p className="text-xs text-muted-foreground mb-1">
                  Controle Administrativo
                </p>
              </div>
            </div>
          )}
          {collapsed && (
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center m-1">
              <span className="text-primary-foreground font-bold text-base">
                SG
              </span>
            </div>
          )}
        </div>

        <SidebarGroup>
          <SidebarGroupLabel className="text-lg mb-2">Funcionalidades</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end
                      className="hover:bg-accent/50 py-6 px-3"
                      activeClassName="bg-accent text-accent-foreground font-medium py-6 px-5"
                    >
                      <item.icon className="w-12 h-12" />
                      {!collapsed && (
                        <div className="flex flex-col items-start">
                          <span className="text-sm">{item.title}</span>
                          <span className="text-xs text-muted-foreground">
                            {item.description}
                          </span>
                        </div>
                      )}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
