"use client";

import { Bell, Search, ChevronDown } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function Header({ title, subtitle }) {
  const [showNotifs, setShowNotifs] = useState(false);
  const unreadCount = 3;

  const notifications = [
    { id: 1, title: "Payment received", message: "You received $5,400.00 from Acme Corp", time: "2m ago", unread: true, type: "success" },
    { id: 2, title: "Security alert", message: "New login from Chrome on Windows", time: "1h ago", unread: true, type: "warning" },
    { id: 3, title: "Transfer complete", message: "$1,000 transferred to Savings", time: "3h ago", unread: true, type: "info" },
    { id: 4, title: "Card payment", message: "Apple Store charged $299.99", time: "Yesterday", unread: false, type: "default" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-100 dark:border-slate-700 px-4 md:px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white font-display">{title}</h1>
          {subtitle && <p className="text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>}
        </div>

        <div className="flex items-center gap-2">
          {/* Search - desktop only */}
          <div className="hidden md:flex items-center gap-2 bg-slate-100 dark:bg-slate-800 rounded-xl px-3 py-2 w-48 lg:w-64">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search…"
              className="bg-transparent text-sm text-slate-700 dark:text-slate-300 placeholder:text-slate-400 outline-none flex-1 w-full"
            />
          </div>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifs(!showNotifs)}
              className="relative p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <Bell className="h-5 w-5 text-slate-600 dark:text-slate-400" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-red-500 rounded-full ring-2 ring-white dark:ring-slate-900" />
              )}
            </button>

            {showNotifs && (
              <div className="absolute right-0 top-full mt-2 w-80 glass-card rounded-2xl overflow-hidden shadow-xl z-50 animate-slide-up">
                <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">Notifications</span>
                  <span className="text-xs text-blue-600 cursor-pointer hover:underline">Mark all read</span>
                </div>
                <div className="divide-y divide-slate-100 dark:divide-slate-700 max-h-80 overflow-y-auto">
                  {notifications.map((n) => (
                    <div key={n.id} className={cn("px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition-colors", n.unread && "bg-blue-50/50 dark:bg-blue-900/10")}>
                      <div className="flex items-start gap-3">
                        <div className={cn("h-2 w-2 rounded-full mt-1.5 flex-shrink-0",
                          n.type === "success" && "bg-emerald-500",
                          n.type === "warning" && "bg-amber-500",
                          n.type === "info" && "bg-blue-500",
                          n.type === "default" && "bg-slate-300",
                        )} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-slate-900 dark:text-white">{n.title}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{n.message}</p>
                          <p className="text-xs text-slate-400 mt-0.5">{n.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Avatar */}
          <button className="flex items-center gap-2 p-1 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold">
              AK
            </div>
            <ChevronDown className="h-4 w-4 text-slate-400 hidden sm:block" />
          </button>
        </div>
      </div>
    </header>
  );
}

