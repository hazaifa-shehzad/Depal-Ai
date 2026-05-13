"use client";

import Link from "next/link";
import { FiBarChart2, FiCpu, FiHome, FiUsers } from "react-icons/fi";

export function MobileNav() {
  const items = [
    { label: "Home", href: "/student", icon: <FiHome /> },
    { label: "AI", href: "/student#assistant", icon: <FiCpu /> },
    { label: "Cohort", href: "/instructor", icon: <FiUsers /> },
    { label: "Admin", href: "/admin", icon: <FiBarChart2 /> },
  ];

  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 px-2 py-2 backdrop-blur-xl lg:hidden">
      <div className="grid grid-cols-4 gap-1">
        {items.map((item) => (
          <Link key={item.href} href={item.href} className="flex flex-col items-center gap-1 rounded-2xl px-2 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-950">
            <span className="text-lg">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
