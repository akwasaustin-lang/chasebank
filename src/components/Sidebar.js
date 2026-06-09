"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  CreditCard,
  ArrowLeftRight,
  Settings,
  LogOut,
  ChevronRight,
  Wallet,
  Menu,
  Shield,
  Sun,
  Moon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { useTheme } from "@/components/ThemeProvider";

const navItems = [
  { id: "Overview", label: "Dashboard", icon: LayoutDashboard },
  { id: "Accounts", label: "Accounts", icon: Wallet },
  { id: "Transactions", label: "Transactions", icon: ArrowLeftRight },
  { id: "Cards", label: "Cards", icon: CreditCard },
  { id: "Settings", label: "Settings", icon: Settings },
];

function NavLink({ item, selected, collapsed, onSelect }) {
  const Icon = item.icon;
  const isActive = selected === item.id;

  return (
    <button
      type="button"
      onClick={() => onSelect(item.id)}
      className={cn(
        "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative w-full text-left",
        isActive
          ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
          : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/60 hover:text-slate-900 dark:hover:text-white",
        collapsed && "justify-center px-2"
      )}
    >
      <Icon className="h-4 w-4 flex-shrink-0" />
      {!collapsed && <span>{item.label}</span>}
      {!collapsed && isActive && <ChevronRight className="h-3 w-3 ml-auto opacity-60" />}
      {collapsed && (
        <div className="absolute left-full ml-3 px-2 py-1 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 transition-opacity">
          {item.label}
        </div>
      )}
    </button>
  );
}

export function Sidebar({ selectedSection, onSelectSection }) {
  const [collapsed, setCollapsed] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <aside
      className={cn(
        "hidden md:flex flex-col h-screen sticky top-0 transition-all duration-300 border-r border-slate-200 dark:border-slate-700",
        "bg-white dark:bg-slate-900",
        collapsed ? "w-16" : "w-60"
      )}
    >
      <div
        className={cn(
          "flex items-center gap-3 px-4 py-5 border-b border-slate-100 dark:border-slate-700",
          collapsed && "justify-center px-2"
        )}
      >
        <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center flex-shrink-0 shadow-md">
          <Shield className="h-4 w-4 text-white" />
        </div>
        {!collapsed && (
          <div>
            <div className="text-sm font-bold text-slate-900 dark:text-white">Chase Bank</div>
            <div className="text-xs text-slate-400">Bank</div>
          </div>
        )}
      </div>

      <nav className="flex-1 px-2 py-4 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.id}
            item={item}
            selected={selectedSection}
            collapsed={collapsed}
            onSelect={onSelectSection}
          />
        ))}
      </nav>

      <div className="px-2 py-4 border-t border-slate-100 dark:border-slate-700 space-y-0.5">
        <button
          type="button"
          onClick={toggleTheme}
          className={cn(
            "flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/60 transition-all",
            collapsed && "justify-center px-2"
          )}
        >
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          {!collapsed && <span>{theme === "dark" ? "Light mode" : "Dark mode"}</span>}
        </button>

        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          className={cn(
            "flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/60 transition-all",
            collapsed && "justify-center px-2"
          )}
        >
          <Menu className="h-4 w-4" />
          {!collapsed && <span>Collapse</span>}
        </button>

        <Link
          href="/login"
          className={cn(
            "flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all",
            collapsed && "justify-center px-2"
          )}
        >
          <LogOut className="h-4 w-4" />
          {!collapsed && <span>Sign out</span>}
        </Link>
      </div>
    </aside>
  );
}

export function MobileNav({ selectedSection, onSelectSection }) {
  const mobileItems = navItems.slice(0, 5);

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 px-2 pb-safe">
      <div className="flex items-center justify-around py-2">
        {mobileItems.map((item) => {
          const isActive = selectedSection === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSection(item.id)}
              className={cn(
                "flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all",
                isActive ? "text-blue-600" : "text-slate-400"
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
      <div className="border-t border-slate-200 dark:border-slate-700 px-3 py-2">
        <Link
          href="/login"
          className="flex items-center justify-center gap-2 rounded-2xl bg-slate-100 px-4 py-3 text-sm font-medium text-red-600 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-red-400 dark:hover:bg-slate-700"
        >
          <LogOut className="h-4 w-4" />
          Sign out
        </Link>
      </div>
    </nav>
  );
}


