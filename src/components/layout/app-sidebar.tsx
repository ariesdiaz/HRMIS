"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, LogOut, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from "@/components/ui/sidebar";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/auth-context";
import { NavigationService, NavItem } from "@/services/navigation.service";
import { AppConfig } from "@/config/app.config";

export function AppSidebar() {
  const pathname = usePathname();
  const { user } = useAuth();
  
  const mainNav = NavigationService.filterByRole(NavigationService.getMainNavigation(), user?.role);
  const intelNav = NavigationService.filterByRole(NavigationService.getIntelligenceNavigation(), user?.role);
  const masterNav = NavigationService.filterByRole(NavigationService.getMasterDataNavigation(), user?.role);
  const adminNav = NavigationService.filterByRole(NavigationService.getAdminNavigation(), user?.role);

  const renderMenuItem = (item: NavItem) => (
    <SidebarMenuItem key={item.title}>
      {item.items ? (
        <Collapsible className="group/collapsible">
          <CollapsibleTrigger asChild>
            <SidebarMenuButton tooltip={item.title} className="text-white/70 hover:text-white hover:bg-sidebar-accent mb-1">
              <item.icon className="h-4 w-4" />
              <span>{item.title}</span>
              <ChevronRight className="ml-auto h-4 w-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
            </SidebarMenuButton>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <SidebarMenuSub className="border-l border-white/10 ml-4 pl-2 space-y-1 mt-1">
              {item.items.map((sub) => (
                <SidebarMenuSubItem key={sub.title}>
                  <SidebarMenuSubButton asChild isActive={pathname === sub.url}>
                    <Link href={sub.url} className="text-white/50 hover:text-white text-xs">
                      {sub.title}
                    </Link>
                  </SidebarMenuSubButton>
                </SidebarMenuSubItem>
              ))}
            </SidebarMenuSub>
          </CollapsibleContent>
        </Collapsible>
      ) : (
        <SidebarMenuButton
          asChild
          isActive={pathname === item.url}
          tooltip={item.title}
          className={cn(
            "text-white/70 hover:text-white hover:bg-sidebar-accent transition-all duration-200 mb-1",
            pathname === item.url && "bg-sidebar-accent text-white font-semibold"
          )}
        >
          <Link href={item.url}>
            <item.icon className="h-4 w-4" />
            <span>{item.title}</span>
            {item.title === "My Task Queue" && (
               <Badge className="ml-auto bg-primary text-white text-[9px] h-4 min-w-[16px] px-1 group-data-[collapsible=icon]:hidden">
                  4
               </Badge>
            )}
          </Link>
        </SidebarMenuButton>
      )}
    </SidebarMenuItem>
  );

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border bg-sidebar">
      <SidebarHeader className="h-16 flex items-center px-6">
        <div className="flex items-center gap-3">
          <div className="bg-primary-foreground/10 p-2 rounded-lg">
            <ShieldCheck className="h-5 w-5 text-white" />
          </div>
          <div className="flex flex-col group-data-[collapsible=icon]:hidden">
            <span className="font-headline font-bold text-sm text-white leading-tight">
              {AppConfig.name}
            </span>
            <span className="text-[10px] text-white/60 font-medium uppercase tracking-tighter">
              Institutional Suite
            </span>
          </div>
        </div>
      </SidebarHeader>
      
      <SidebarContent className="px-3">
        <SidebarGroup>
          <SidebarGroupLabel className="text-white/40 px-4 py-2 uppercase text-[10px] tracking-widest font-bold">
            Operations
          </SidebarGroupLabel>
          <SidebarMenu>
            {mainNav.map(renderMenuItem)}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup className="mt-4">
          <SidebarGroupLabel className="text-white/40 px-4 py-2 uppercase text-[10px] tracking-widest font-bold">
            Intelligence
          </SidebarGroupLabel>
          <SidebarMenu>
            {intelNav.map(renderMenuItem)}
          </SidebarMenu>
        </SidebarGroup>

        {masterNav.length > 0 && (
          <SidebarGroup className="mt-4">
            <SidebarGroupLabel className="text-white/40 px-4 py-2 uppercase text-[10px] tracking-widest font-bold">
              Registry
            </SidebarGroupLabel>
            <SidebarMenu>
              {masterNav.map(renderMenuItem)}
            </SidebarMenu>
          </SidebarGroup>
        )}

        <SidebarGroup className="mt-4">
          <SidebarGroupLabel className="text-white/40 px-4 py-2 uppercase text-[10px] tracking-widest font-bold">
            System
          </SidebarGroupLabel>
          <SidebarMenu>
            {adminNav.map(renderMenuItem)}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild className="text-white/60 hover:text-white hover:bg-destructive/10 hover:text-destructive transition-colors">
              <Link href="/login">
                <LogOut className="h-4 w-4" />
                <span>Logout Session</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
