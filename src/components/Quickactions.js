"use client";

import { ArrowUpRight, ArrowDownLeft, ArrowLeftRight, Plus, QrCode, Receipt } from "lucide-react";

const actions = [
  { label: "Send Money", icon: ArrowUpRight, color: "from-blue-500 to-blue-600", bg: "bg-blue-50 dark:bg-blue-900/20" },
  { label: "Request", icon: ArrowDownLeft, color: "from-emerald-500 to-emerald-600", bg: "bg-emerald-50 dark:bg-emerald-900/20" },
  { label: "Transfer", icon: ArrowLeftRight, color: "from-purple-500 to-purple-600", bg: "bg-purple-50 dark:bg-purple-900/20" },
  { label: "New Card", icon: Plus, color: "from-amber-500 to-orange-500", bg: "bg-amber-50 dark:bg-amber-900/20" },
  { label: "Scan & Pay", icon: QrCode, color: "from-pink-500 to-rose-500", bg: "bg-pink-50 dark:bg-pink-900/20" },
  { label: "Statement", icon: Receipt, color: "from-slate-500 to-slate-600", bg: "bg-slate-50 dark:bg-slate-800/40" },
];

export function QuickActions() {
  return (
    <div className="glass-card rounded-2xl p-5">
      <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {actions.map(({ label, icon: Icon, color, bg }, i) => (
          <button
            key={label}
            type="button"
            disabled
            aria-disabled="true"
            className={`flex flex-col items-center gap-2 p-3 rounded-xl ${bg} opacity-60 cursor-not-allowed transition-all duration-200 animate-fade-in`}
            style={{ animationDelay: `${i * 40}ms` }}
          >
            <div className={`h-9 w-9 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-sm`}>
              <Icon className="h-4 w-4 text-white" />
            </div>
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400 text-center leading-tight">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}