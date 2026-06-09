"use client";

import { Eye, EyeOff, Copy, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { formatCurrency, formatAccountNumber, cn } from "@/lib/utils";
import Link from "next/link";

function AccountTypeLabel(type) {
  const map = {
    checking: { label: "Checking", color: "from-blue-500 to-blue-700" },
    savings: { label: "Savings", color: "from-emerald-500 to-emerald-700" },
    investment: { label: "Investment", color: "from-purple-500 to-indigo-700" },
  };
  return map[type];
}

export function AccountCard({ account, compact = false }) {
  const [balanceVisible, setBalanceVisible] = useState(true);
  const [copied, setCopied] = useState(false);
  const typeInfo = AccountTypeLabel(account.account_type);

  const copyAccount = () => {
    navigator.clipboard.writeText(account.account_number);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  if (compact) {
    return (
      <div className="glass-card rounded-2xl p-4 card-hover">
        <div className="flex items-center gap-3">
          <div className={cn("h-9 w-9 rounded-xl bg-gradient-to-br flex items-center justify-center text-white text-xs font-bold shadow-sm", typeInfo.color)}>
            {typeInfo.label[0]}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">{typeInfo.label}</p>
            <p className="text-xs text-slate-400">{formatAccountNumber(account.account_number)}</p>
          </div>
          <p className="text-sm font-bold text-slate-900 dark:text-white">
            {balanceVisible ? formatCurrency(account.balance, account.currency, true) : "••••"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("relative overflow-hidden rounded-2xl p-6 text-white bg-gradient-to-br shadow-xl card-hover", typeInfo.color)}>
      {/* Decorative circles */}
      <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-white/10" />
      <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-white/5" />

      <div className="relative">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-xs font-medium text-white/70 uppercase tracking-wider">Chase Bank</p>
            <p className="text-sm font-semibold mt-0.5">{typeInfo.label} Account</p>
          </div>
          <div className="h-8 w-12 rounded-md bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <span className="text-xs font-bold">VISA</span>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center gap-2">
            <p className="text-2xl font-bold font-display tracking-tight">
              {balanceVisible ? formatCurrency(account.balance, account.currency) : "•••••••"}
            </p>
            <button
              onClick={() => setBalanceVisible(!balanceVisible)}
              className="p-1 rounded-full hover:bg-white/20 transition-colors"
            >
              {balanceVisible ? <EyeOff className="h-4 w-4 text-white/70" /> : <Eye className="h-4 w-4 text-white/70" />}
            </button>
          </div>
          <p className="text-xs text-white/60 mt-0.5">Available balance</p>
        </div>

        <div className="flex items-center justify-between">
          <button
            onClick={copyAccount}
            className="flex items-center gap-2 text-xs text-white/70 hover:text-white transition-colors group"
          >
            <span>{formatAccountNumber(account.account_number)}</span>
            <Copy className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
            {copied && <span className="text-emerald-300 text-xs">Copied!</span>}
          </button>
          <Link
            href={`/accounts/${account.id}`}
            className="flex items-center gap-1 text-xs text-white/70 hover:text-white transition-colors"
          >
            View details <ArrowUpRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function AccountsList({ accounts }: { accounts: Account[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {accounts.map((acc, i) => (
        <div key={acc.id} className="animate-slide-up" style={{ animationDelay: `${i * 60}ms` }}>
          <AccountCard account={acc} />
        </div>
      ))}
    </div>
  );
}