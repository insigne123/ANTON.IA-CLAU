"use client";

import { usePathname } from "next/navigation";
import { Building2, Search, Star, Send, Briefcase, Settings, BotMessageSquare } from "lucide-react";
import {
  Sidebar,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarHeader,
  SidebarFooter,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

const menuItems = [
  { href: "/dashboard", label: "Búsqueda de leads", icon: Search },
  { href: "/company-profile", label: "Mi perfil de empresa", icon: Building2 },
  { href: "/saved-leads", label: "Leads guardados", icon: Star },
  { href: "/contacted-leads", label: "Leads contactados", icon: Send },
  { href: "/job-search", label: "Búsqueda de Trabajo", icon: Briefcase },
];

const settingsItems = [
  { href: "/settings", label: "Configuración", icon: Settings },
];

export function AppSidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    return pathname === href;
  };

  return (
    <Sidebar collapsible="icon" variant="sidebar">
      <SidebarHeader className="h-16 flex items-center justify-center p-4">
        <div className="flex items-center gap-2">
            <BotMessageSquare className="text-primary size-8" />
            <h1 className={cn("font-headline text-xl font-bold text-white", "group-data-[collapsible=icon]:hidden")}>
                ANTON.IA
            </h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  href={item.href}
                  asChild
                  isActive={isActive(item.href)}
                  tooltip={item.label}
                >
                  <a href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarGroup>
             <SidebarMenu>
                {settingsItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                    href={item.href}
                    asChild
                    isActive={isActive(item.href)}
                    tooltip={item.label}
                    >
                    <a href={item.href}>
                        <item.icon />
                        <span>{item.label}</span>
                    </a>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                ))}
            </SidebarMenu>
        </SidebarGroup>
      </SidebarFooter>
    </Sidebar>
  );
}
