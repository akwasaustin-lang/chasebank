"use client";

import { TrendingUp, TrendingDown, DollarSign, PiggyBank, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";

function StatCard({ label, value, change, changeLabel, currency = "USD", icon, gradient, delay = 0 }) {
  const isPositive = (change ?? 0) >= 0;

  return (
    <div
      className="glass-card rounded-2xl p-5 card-hover animate-slide-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={cn("h-10 w-10 rounded-xl flex items-center justify-center shadow-sm", gradient)}>
          {icon}
        </div>
        {change !== undefined && (
          <div className={cn(
            "flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full",
            isPositive ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" : "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
          )}>
            {isPositive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
            {Math.abs(change)}%
          </div>
        )}
      </div>

      <div className="space-y-1">
        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{label}</p>
        <p className="text-2xl font-bold text-slate-900 dark:text-white font-display tracking-tight">
          {formatCurrency(value, currency, true)}
        </p>
        {changeLabel && (
          <p className="text-xs text-slate-400 dark:text-slate-500">{changeLabel}</p>
        )}
      </div>
    </div>
  );
}

export function DashboardStats() {
  const stats = [
    {
      label: "Total Balance",
      value: 205507.07,
      change: 8.2,
      changeLabel: "vs last month",
      icon: <DollarSign className="h-5 w-5 text-blue-600" />,
      gradient: "bg-blue-100 dark:bg-blue-900/40",
      delay: 0,
    },
    {
      label: "Monthly Income",
      value: 5650.00,
      change: 4.6,
      changeLabel: "vs last month",
      icon: <TrendingUp className="h-5 w-5 text-emerald-600" />,
      gradient: "bg-emerald-100 dark:bg-emerald-900/40",
      delay: 50,
    },
    {
      label: "Monthly Expenses",
      value: 1520.35,
      change: -12.1,
      changeLabel: "vs last month",
      icon: <TrendingDown className="h-5 w-5 text-amber-600" />,
      gradient: "bg-amber-100 dark:bg-amber-900/40",
      delay: 100,
    },
    {
      label: "Total Savings",
      value: 48200.00,
      change: 6.4,
      changeLabel: "goal: $60,000",
      icon: <PiggyBank className="h-5 w-5 text-purple-600" />,
      gradient: "bg-purple-100 dark:bg-purple-900/40",
      delay: 150,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {stats.map((s) => (
        <StatCard key={s.label} {...s} />
      ))}
    </div>
  );
}