
"use client";

import * as React from "react";
import {
  LayoutDashboard,
  Users,
  FolderOpen,
  FileText,
  BarChart3,
  ShieldCheck,
  Settings,
  Info,
  ChevronRight,
  LogOut,
  History,
  Briefcase
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const navItems = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    url: "/dashboard",
  },
  {
    title: "Employees",
    icon: Users,
    url: "/employees",
  },
  {
    title: "Digital 201 Folder",
    icon: FolderOpen,
    url: "/documents",
  },
  {
    title: "Reports",
    icon: FileText,
    url: "/reports",
  },
  {
    title: "Analytics",
    icon: BarChart3,
    url: "/analytics",
  },
];

const adminItems = [
  {
    title: "User Management",
    icon: ShieldCheck,
    url: "/users",
  },
  {
    title: "Settings",
    icon: Settings,
    url: "/settings",
  },
  {
    title: "About",
    icon: Info,
    url: "/about",
  },
];

/**
 * Collapsible Enterprise Sidebar with navigation and user context.
 */
export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border bg-sidebar">
      <SidebarHeader className="h-16 flex items-center px-6">
        <div className="flex items-center gap-3">
          <div className="bg-primary-foreground/10 p-2 rounded-lg">
            <Briefcase className="h-5 w-5 text-white" />
          </div>
          <div className="flex flex-col group-data-[collapsible=icon]:hidden">
            <span className="font-headline font-bold text-sm text-white leading-tight">
              HR 201 System
            </span>
            <span className="text-[10px] text-white/60 font-medium uppercase tracking-tighter">
              Enterprise Suite
            </span>
          </div>
        </div>
      </SidebarHeader>
      
      <SidebarContent className="px-3">
        <SidebarGroup>
          <SidebarGroupLabel className="text-white/40 px-4 py-2 uppercase text-[10px] tracking-widest font-bold">
            Main Navigation
          </SidebarGroupLabel>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.title}>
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
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup className="mt-4">
          <SidebarGroupLabel className="text-white/40 px-4 py-2 uppercase text-[10px] tracking-widest font-bold">
            System Admin
          </SidebarGroupLabel>
          <SidebarMenu>
            {adminItems.map((item) => (
              <SidebarMenuItem key={item.title}>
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
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3 mb-4 group-data-[collapsible=icon]:hidden">
          <Avatar className="h-9 w-9 border border-white/20">
            <AvatarImage src="https://picsum.photos/seed/admin/100/100" />
            <AvatarFallback className="bg-primary text-white">AD</AvatarFallback>
          </Avatar>
          <div className="flex flex-col overflow-hidden">
            <span className="text-xs font-semibold text-white truncate">Administrator</span>
            <span className="text-[10px] text-white/50 truncate">Super User</span>
          </div>
        </div>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild className="text-white/60 hover:text-white hover:bg-destructive/10 hover:text-destructive transition-colors">
              <Link href="/login">
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
