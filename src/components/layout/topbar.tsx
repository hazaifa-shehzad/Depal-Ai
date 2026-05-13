"use client";

import { FiMenu, FiSearch } from "react-icons/fi";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { NotificationDropdown } from "@/components/layout/notification-dropdown";

interface TopbarProps {
  title?: string;
  onMenuClick?: () => void;
}

export function Topbar({ title = "Dashboard", onMenuClick }: TopbarProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Button className="lg:hidden" variant="secondary" size="icon" onClick={onMenuClick} aria-label="Open menu">
            <FiMenu />
          </Button>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">AtomPath AI</p>
            <h2 className="font-black tracking-tight text-slate-950">{title}</h2>
          </div>
        </div>

        <div className="hidden max-w-sm flex-1 md:block">
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <Input className="pl-10" placeholder="Search learners, modules, insights..." aria-label="Search" />
          </div>
        </div>

        <NotificationDropdown />
      </div>
    </header>
  );
}
