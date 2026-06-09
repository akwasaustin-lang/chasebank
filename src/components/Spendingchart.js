"use client";

import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Legend
} from "recharts";
import { generateChartData, generateSpendingInsights, getCategoryColor, formatCurrency, cn } from "@/lib/utils";
import { useState } from "react";

const chartData = generateChartData();
const spendingData = generateSpendingInsights();

export function SpendingChart() {
  const [activeTab, setActiveTab] = useState("area");

  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Cash Flow</h3>
          <p className="text-xs text-slate-400 mt-0.5">Income vs Expenses this year</p>
        </div>
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
          <button
            onClick={() => setActiveTab("area")}
            className={cn("px-3 py-1 rounded-md text-xs font-medium transition-all", activeTab === "area" ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm" : "text-slate-500")}
          >
            Area
          </button>
          <button
            onClick={() => setActiveTab("bar")}
            className={cn("px-3 py-1 rounded-md text-xs font-medium transition-all", activeTab === "bar" ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm" : "text-slate-500")}
          >
            Bar
          </button>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        {activeTab === "area" ? (
          <AreaChart data={chartData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" strokeOpacity={0.5} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
            <Tooltip
              contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 24px rgba(0,0,0,0.12)", fontSize: "12px" }}
              formatter={(value: number) => [formatCurrency(value), ""]}
            />
            <Area type="monotone" dataKey="income" stroke="#3B82F6" strokeWidth={2} fill="url(#incomeGrad)" name="Income" />
            <Area type="monotone" dataKey="expenses" stroke="#F59E0B" strokeWidth={2} fill="url(#expenseGrad)" name="Expenses" />
          </AreaChart>
        ) : (
          <BarChart data={chartData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }} barGap={2}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" strokeOpacity={0.5} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
            <Tooltip
              contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 24px rgba(0,0,0,0.12)", fontSize: "12px" }}
              formatter={(value: number) => [formatCurrency(value), ""]}
            />
            <Bar dataKey="income" fill="#3B82F6" radius={[4, 4, 0, 0]} name="Income" />
            <Bar dataKey="expenses" fill="#F59E0B" radius={[4, 4, 0, 0]} name="Expenses" />
          </BarChart>
        )}
      </ResponsiveContainer>

      <div className="flex items-center gap-4 mt-3">
        <div className="flex items-center gap-1.5">
          <div className="h-2.5 w-2.5 rounded-full bg-blue-500" />
          <span className="text-xs text-slate-500">Income</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="h-2.5 w-2.5 rounded-full bg-amber-500" />
          <span className="text-xs text-slate-500">Expenses</span>
        </div>
      </div>
    </div>
  );
}

export function SpendingBreakdown() {
  const total = spendingData.reduce((sum, s) => sum + s.amount, 0);

  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Spending Breakdown</h3>
        <p className="text-xs text-slate-400 mt-0.5">This month</p>
      </div>

      <div className="flex items-center gap-4 mb-4">
        <ResponsiveContainer width={100} height={100}>
          <PieChart>
            <Pie data={spendingData} dataKey="amount" cx="50%" cy="50%" innerRadius={28} outerRadius={46} strokeWidth={0} paddingAngle={2}>
              {spendingData.map((entry, i) => (
                <Cell key={i} fill={getCategoryColor(entry.category)} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div>
          <p className="text-xl font-bold text-slate-900 dark:text-white font-display">{formatCurrency(total)}</p>
          <p className="text-xs text-slate-400">Total spent</p>
        </div>
      </div>

      <div className="space-y-2">
        {spendingData.slice(0, 5).map((item) => (
          <div key={item.category} className="flex items-center gap-3">
            <div className="h-2 w-2 rounded-full flex-shrink-0" style={{ backgroundColor: getCategoryColor(item.category) }} />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-0.5">
                <span className="text-xs text-slate-600 dark:text-slate-400 capitalize truncate">
                  {item.category.replace("_", " ")}
                </span>
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex-shrink-0 ml-2">
                  {formatCurrency(item.amount)}
                </span>
              </div>
              <div className="h-1 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${item.percentage}%`, backgroundColor: getCategoryColor(item.category) }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
