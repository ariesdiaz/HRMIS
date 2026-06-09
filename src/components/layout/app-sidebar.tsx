
"use client";

import * as React from "react";
import {
  LayoutDashboard,
  Users,
  Search,
  LineChart,
  GraduationCap,
  Trophy,
  CalendarDays,
  ShieldCheck,
  Settings,
  LogOut,
  ChevronRight,
  FileText,
  History,
  Activity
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
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const navItems = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    url: "/dashboard",
  },
  {
    title: "Employee 201 Files",
    icon: Users,
    url: "/employees",
    items: [
      { title: "Service Records", url: "/employees/records" },
      { title: "Plantilla Management", url: "/employees/plantilla" },
    ]
  },
  {
    title: "Recruitment (RSP)",
    icon: Search,
    url: "/recruitment",
  },
  {
    title: "Performance (SPMS)",
    icon: LineChart,
    url: "/performance",
  },
  {
    title: "Learning & Dev",
    icon: GraduationCap,
    url: "/learning",
  },
  {
    title: "Rewards & Recognition",
    icon: Trophy,
    url: "/rewards",
  },
  {
    title: "Leave Management",
    icon: CalendarDays,
    url: "/leaves",
  },
  {
    title: "Maturity Analytics",
    icon: ShieldCheck,
    url: "/analytics",
  },
  {
    title: "System Audit",
    icon: Activity,
    url: "/audit",
  },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader className="h-16 flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="bg-accent p-2 rounded-lg text-white">
            <ShieldCheck size={20} />
          </div>
          <span className="font-headline font-bold text-lg text-white group-data-[collapsible=icon]:hidden">
            GHRMIS Prime
          </span>
        </div>
        <SidebarTrigger className="text-white hover:bg-sidebar-accent" />
      </SidebarHeader>
      
      <SidebarContent className="px-2">
        <SidebarGroup>
          <SidebarGroupLabel className="text-white/50 px-4 py-2 uppercase text-[10px] tracking-wider">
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
                    "text-white/80 hover:text-white hover:bg-sidebar-accent mb-1",
                    pathname === item.url && "bg-sidebar-accent text-white"
                  )}
                >
                  <Link href={item.url}>
                    <item.icon className="mr-2 h-4 w-4" />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
                {item.items && (
                  <SidebarMenuSub className="border-l border-white/20 ml-6 mt-1 space-y-1">
                    {item.items.map((sub) => (
                      <SidebarMenuSubItem key={sub.title}>
                        <SidebarMenuSubButton asChild isActive={pathname === sub.url}>
                          <Link href={sub.url} className="text-white/60 hover:text-white">
                            {sub.title}
                          </Link>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                )}
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3 mb-4 group-data-[collapsible=icon]:hidden">
          <Avatar className="h-9 w-9 border border-white/20">
            <AvatarImage src="https://picsum.photos/seed/admin/100/100" />
            <AvatarFallback>HR</AvatarFallback>
          </Avatar>
          <div className="flex flex-col overflow-hidden">
            <span className="text-xs font-semibold text-white truncate">Juan Dela Cruz</span>
            <span className="text-[10px] text-white/60 truncate">HR Administrator</span>
          </div>
        </div>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild className="text-white/60 hover:text-white hover:bg-sidebar-accent">
              <Link href="/login">
                <LogOut className="mr-2 h-4 w-4" />
                <span>Logout</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
