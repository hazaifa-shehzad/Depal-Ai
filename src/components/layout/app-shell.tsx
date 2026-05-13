"use client";

import { useState, type ReactNode } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Drawer } from "@/components/ui/drawer";
import type { UserRole } from "@/types/lms";

interface AppShellProps {
  children: ReactNode;
  role?: UserRole;
  title?: string;
}

export function AppShell({ children, role = "student", title }: AppShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <Sidebar role={role} />
      <Drawer open={mobileOpen} title="AtomPath AI" description="Adaptive LMS navigation" side="left" onClose={() => setMobileOpen(false)}>
        <Sidebar role={role} mobile />
      </Drawer>
      <div className="lg:pl-72">
        <Topbar title={title} onMenuClick={() => setMobileOpen(true)} />
        <main className="px-4 pb-24 pt-6 sm:px-6 lg:px-8 lg:pb-8">{children}</main>
      </div>
      <MobileNav />
    </div>
  );
}
