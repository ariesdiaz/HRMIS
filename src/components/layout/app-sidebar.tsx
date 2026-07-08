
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
  Briefcase,
  Database,
  Building,
  GraduationCap,
  Award,
  Stethoscope,
  MapPin,
  Settings2,
  Inbox,
  GitBranch,
  Activity,
  Network,
  Zap,
  TrendingUp,
  Target,
  FileBarChart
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
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Badge } from "@/components/ui/badge";

const navItems = [
  { title: "Dashboard", icon: LayoutDashboard, url: "/dashboard" },
  { title: "Personnel Master", icon: Users, url: "/employees" },
  { title: "Digital 201 Folder", icon: FolderOpen, url: "/documents" },
  { title: "Organization", icon: Network, url: "/organization" },
  { title: "Performance (SPMS)", icon: Target, url: "/performance" },
  { title: "Talent & Career", icon: TrendingUp, url: "/talent" },
  { title: "Leave & Benefits", icon: History, url: "/leaves" },
  { title: "Intelligence & Reports", icon: FileBarChart, url: "/reports" },
  { title: "Maturity Analytics", icon: BarChart3, url: "/analytics" },
];

const intelligenceItems = [
  { title: "Compliance Hub", icon: ShieldCheck, url: "/compliance" },
  { title: "Rule Orchestration", icon: Zap, url: "/rules" },
  { title: "My Task Queue", icon: Inbox, url: "/tasks" },
  { title: "Audit Trail", icon: Activity, url: "/audit" },
];

const masterDataItems = [
  { title: "Offices & Structure", icon: Building, url: "/master-data/offices" },
  { title: "Employment Types", icon: Briefcase, url: "/master-data/employment-types" },
  { title: "Document Categories", icon: FolderOpen, url: "/master-data/document-categories" },
  { title: "Education Levels", icon: GraduationCap, url: "/master-data/education-levels" },
  { title: "Awards & Recognition", icon: Award, url: "/master-data/award-types" },
  { title: "Medical Types", icon: Stethoscope, url: "/master-data/medical-types" },
  { title: "Location Management", icon: MapPin, url: "/master-data/locations" },
];

const adminItems = [
  { title: "User Management", icon: Users, url: "/users" },
  { title: "System Settings", icon: Settings2, url: "/settings" },
  { title: "About System", icon: Info, url: "/about" },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border bg-sidebar">
      <SidebarHeader className="h-16 flex items-center px-6">
        <div className="flex items-center gap-3">
          <div className="bg-primary-foreground/10 p-2 rounded-lg">
            <ShieldCheck className="h-5 w-5 text-white" />
          </div>
          <div className="flex flex-col group-data-[collapsible=icon]:hidden">
            <span className="font-headline font-bold text-sm text-white leading-tight">
              GHRMIS Prime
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

        {/* Intelligence & Rules Section */}
        <SidebarGroup className="mt-4">
          <SidebarGroupLabel className="text-white/40 px-4 py-2 uppercase text-[10px] tracking-widest font-bold">
            Intelligence & Tasks
          </SidebarGroupLabel>
          <SidebarMenu>
            {intelligenceItems.map((item) => (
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
                    {item.title === "My Task Queue" && (
                       <Badge className="ml-auto bg-primary text-white text-[9px] h-4 min-w-[16px] px-1 group-data-[collapsible=icon]:hidden">
                          4
                       </Badge>
                    )}
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        {/* Master Data Section */}
        <SidebarGroup className="mt-4">
          <SidebarGroupLabel className="text-white/40 px-4 py-2 uppercase text-[10px] tracking-widest font-bold">
            Data Repository
          </SidebarGroupLabel>
          <SidebarMenu>
            <Collapsible className="group/collapsible">
              <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                  <SidebarMenuButton tooltip="Master Data" className="text-white/70 hover:text-white hover:bg-sidebar-accent mb-1">
                    <Database className="h-4 w-4" />
                    <span>Master Data</span>
                    <ChevronRight className="ml-auto h-4 w-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                  </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarMenuSub className="border-l border-white/10 ml-4 pl-2 space-y-1 mt-1">
                    {masterDataItems.map((sub) => (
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
              </SidebarMenuItem>
            </Collapsible>
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup className="mt-4">
          <SidebarGroupLabel className="text-white/40 px-4 py-2 uppercase text-[10px] tracking-widest font-bold">
            Administrative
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
