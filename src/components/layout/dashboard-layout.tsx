
"use client";

import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { Search, Bell, Moon, Sun, User, HelpCircle, History, LogOut, ShieldCheck, Key } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { AuthGuard } from "@/guards/auth-guard";
import { useAuth } from "@/contexts/auth-context";
import Link from "next/link";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();

  return (
    <AuthGuard>
      <SidebarProvider>
        <div className="flex min-h-screen w-full bg-slate-50/50">
          <AppSidebar />
          <SidebarInset className="flex flex-col flex-1 overflow-hidden">
            {/* Top Header */}
            <header className="h-16 border-b bg-white flex items-center justify-between px-6 sticky top-0 z-40 shadow-sm">
              <div className="flex items-center gap-4">
                <SidebarTrigger className="text-slate-500 hover:text-primary transition-colors" />
                <div className="h-6 w-px bg-slate-200 hidden md:block" />
                <div className="relative hidden md:block w-80">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <Input
                    type="search"
                    placeholder="Quick Search (ID, Name, Doc)..."
                    className="pl-10 bg-slate-50 border-none shadow-none focus-visible:ring-1 focus-visible:ring-primary/20 w-full text-sm"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 md:gap-4">
                <div className="flex items-center gap-1">
                  <Link href="/tasks">
                    <Button variant="ghost" size="icon" className="text-slate-500 relative">
                      <Bell size={18} />
                      <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-destructive rounded-full border-2 border-white flex items-center justify-center">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-destructive opacity-75"></span>
                      </span>
                    </Button>
                  </Link>
                  <Button variant="ghost" size="icon" className="text-slate-500 hidden sm:flex">
                    <Moon size={18} />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-slate-500 hidden sm:flex">
                    <HelpCircle size={18} />
                  </Button>
                </div>

                <div className="h-8 w-px bg-slate-200 mx-1 hidden sm:block" />

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-9 px-2 flex items-center gap-2 hover:bg-slate-100 rounded-lg transition-all">
                      <div className="flex flex-col items-end text-right hidden lg:flex">
                        <span className="text-[11px] font-bold text-slate-900 leading-none">
                          {user?.name || 'Administrator'}
                        </span>
                        <span className="text-[9px] text-slate-500 uppercase tracking-tighter mt-0.5">
                          {user?.role.replace('_', ' ') || 'Super User'}
                        </span>
                      </div>
                      <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                        <User size={16} />
                      </div>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56 mt-2">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/profile" className="cursor-pointer flex items-center">
                        <User className="mr-2 h-4 w-4" /> My Profile
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/profile/password" className="cursor-pointer flex items-center">
                        <Key className="mr-2 h-4 w-4" /> Change Password
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/audit" className="cursor-pointer flex items-center">
                        <History className="mr-2 h-4 w-4" /> Activity Logs
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={logout} className="text-destructive cursor-pointer">
                      <LogOut className="mr-2 h-4 w-4" /> Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </header>

            {/* Scrollable Main Content */}
            <main className="flex-1 overflow-y-auto p-4 md:p-8">
              <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                {children}
              </div>
            </main>

            {/* Global Footer */}
            <footer className="h-12 border-t bg-white flex items-center justify-between px-8 text-[11px] text-slate-400 shrink-0">
              <div className="flex items-center gap-4">
                <span className="font-semibold text-slate-500 uppercase tracking-widest">HR 201 System v1.0.0</span>
                <span>© 2024 Institutional Human Resource Office</span>
              </div>
              <div className="flex items-center gap-4 uppercase font-bold tracking-tighter">
                <span className="text-success flex items-center gap-1">
                  <ShieldCheck size={12} /> System Operational
                </span>
                <span className="text-slate-300">|</span>
                <span>Secure Environment</span>
              </div>
            </footer>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </AuthGuard>
  );
}
