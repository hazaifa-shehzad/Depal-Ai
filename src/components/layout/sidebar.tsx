"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiBarChart2, FiBookOpen, FiCpu, FiGrid, FiHome, FiSettings, FiUsers } from "react-icons/fi";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { NavItem, UserRole } from "@/types/lms";

const roleNav: Record<UserRole, NavItem[]> = {
  student: [
    { label: "Dashboard", href: "/student", icon: <FiHome /> },
    { label: "Learning Path", href: "/student#path", icon: <FiBookOpen /> },
    { label: "AI Assistant", href: "/student#assistant", icon: <FiCpu />, badge: "AI" },
  ],
  instructor: [
    { label: "Dashboard", href: "/instructor", icon: <FiHome /> },
    { label: "At-risk Learners", href: "/instructor#risk", icon: <FiUsers /> },
    { label: "Insights", href: "/instructor#insights", icon: <FiBarChart2 /> },
  ],
  admin: [
    { label: "Dashboard", href: "/admin", icon: <FiGrid /> },
    { label: "Programs", href: "/admin#programs", icon: <FiBookOpen /> },
    { label: "Analytics", href: "/admin#analytics", icon: <FiBarChart2 /> },
    { label: "Settings", href: "/admin#settings", icon: <FiSettings /> },
  ],
};

interface SidebarProps {
  role?: UserRole;
  className?: string;
  mobile?: boolean;
}

export function Sidebar({ role = "student", className, mobile = false }: SidebarProps) {
  const pathname = usePathname();
  const items = roleNav[role];

  return (
    <aside
      className={cn(
        mobile
          ? "flex h-auto w-full flex-col bg-white p-0"
          : "hidden h-screen w-72 shrink-0 border-r border-slate-200 bg-white p-4 lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:flex-col",
        className,
      )}
    >
      <Link href="/" className="flex items-center gap-3 rounded-2xl px-3 py-2">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-lg font-black text-white">A</span>
        <div>
          <p className="font-black tracking-tight text-slate-950">AtomPath AI</p>
          <p className="text-xs font-medium text-slate-500">Adaptive LMS</p>
        </div>
      </Link>

      <nav className="mt-8 space-y-1">
        {items.map((item) => {
          const active = pathname === item.href.split("#")[0];
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center justify-between gap-3 rounded-2xl px-3 py-3 text-sm font-semibold transition",
                active ? "bg-slate-950 text-white shadow-sm" : "text-slate-600 hover:bg-slate-100 hover:text-slate-950",
              )}
            >
              <span className="flex items-center gap-3">
                <span className="text-lg">{item.icon}</span>
                {item.label}
              </span>
              {item.badge ? <Badge variant={active ? "dark" : "info"}>{item.badge}</Badge> : null}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto rounded-2xl bg-slate-950 p-4 text-white">
        <p className="text-sm font-bold">Hackathon Mode</p>
        <p className="mt-1 text-xs leading-5 text-slate-300">Build fast, demo clearly, and connect every screen to the problem statement.</p>
      </div>
    </aside>
  );
}
