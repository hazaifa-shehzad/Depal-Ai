"use client";

import { useState } from "react";
import { FiBell } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { notifications } from "@/lib/mock-data";

export function NotificationDropdown() {
  const [open, setOpen] = useState(false);
  const unreadCount = notifications.filter((item) => item.unread).length;

  return (
    <div className="relative">
      <Button variant="secondary" size="icon" onClick={() => setOpen((value) => !value)} aria-label="Open notifications">
        <FiBell />
        {unreadCount ? <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white" /> : null}
      </Button>

      {open ? (
        <div className="absolute right-0 z-30 mt-3 w-[min(22rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
          <div className="border-b border-slate-100 p-4">
            <p className="font-bold text-slate-950">Notifications</p>
            <p className="text-xs text-slate-500">Live system and learning alerts</p>
          </div>
          <div className="max-h-80 overflow-y-auto">
            {notifications.map((item) => (
              <div key={item.id} className="flex gap-3 border-b border-slate-100 p-4 last:border-b-0">
                <span className={`mt-1 h-2.5 w-2.5 rounded-full ${item.unread ? "bg-blue-600" : "bg-slate-200"}`} />
                <div>
                  <p className="text-sm font-bold text-slate-950">{item.title}</p>
                  <p className="mt-1 text-sm leading-5 text-slate-500">{item.description}</p>
                  <p className="mt-2 text-xs font-medium text-slate-400">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
