"use client";

import { ArrowUpRight, ArrowDownLeft, ArrowLeftRight, ChevronRight } from "lucide-react";
import { formatCurrency, formatDate, getCategoryIcon, getCategoryColor, cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import Link from "next/link";

export function TransactionItem({ transaction }) {
  const isCredit = transaction.type === "credit";
  const isTransfer = transaction.type === "transfer";
  const catColor = getCategoryColor(transaction.category);
  const catIcon = getCategoryIcon(transaction.category);

  return (
    <div className="flex items-center gap-4 px-4 py-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors rounded-xl cursor-pointer group">
      {/* Icon */}
      <div
        className="h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0 text-base"
        style={{ backgroundColor: `${catColor}18` }}
      >
        {catIcon}
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">{transaction.description}</p>
          {transaction.status === "pending" && (
            <Badge variant="warning" size="sm" dot>Pending</Badge>
          )}
        </div>
        <div className="flex items-center gap-2 mt-0.5">
          <p className="text-xs text-slate-400 dark:text-slate-500">{formatDate(transaction.created_at, "relative")}</p>
          {transaction.merchant_name && (
            <>
              <span className="text-slate-200 dark:text-slate-700">·</span>
              <p className="text-xs text-slate-400 dark:text-slate-500 truncate">{transaction.merchant_name}</p>
            </>
          )}
        </div>
      </div>

      {/* Amount */}
      <div className="text-right flex-shrink-0">
        <p className={cn(
          "text-sm font-bold",
          isCredit ? "text-emerald-600 dark:text-emerald-400" : isTransfer ? "text-blue-600 dark:text-blue-400" : "text-slate-900 dark:text-white"
        )}>
          {isCredit ? "+" : isTransfer ? "⇄ " : "-"}
          {formatCurrency(transaction.amount, transaction.currency)}
        </p>
        <div className="flex items-center justify-end mt-0.5">
          {isCredit
            ? <ArrowDownLeft className="h-3 w-3 text-emerald-500" />
            : isTransfer
            ? <ArrowLeftRight className="h-3 w-3 text-blue-400" />
            : <ArrowUpRight className="h-3 w-3 text-slate-400" />
          }
        </div>
      </div>

      <ChevronRight className="h-4 w-4 text-slate-300 dark:text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  );
}

export function TransactionList({ transactions, title = "Recent Transactions", showViewAll = true, limit }) {
  const displayed = limit ? transactions.slice(0, limit) : transactions;

  if (transactions.length === 0) {
    return (
      <div className="glass-card rounded-2xl p-8 text-center">
        <p className="text-3xl mb-3">📭</p>
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">No transactions yet</p>
        <p className="text-xs text-slate-400 mt-1">Your transactions will appear here</p>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-2xl overflow-hidden">
      <div className="flex items-center justify-between px-4 py-4 border-b border-slate-100 dark:border-slate-700">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{title}</h3>
        {showViewAll && (
          <Link href="/transactions" className="text-xs text-blue-600 dark:text-blue-400 font-medium hover:underline flex items-center gap-0.5">
            View all <ChevronRight className="h-3 w-3" />
          </Link>
        )}
      </div>
      <div className="p-2">
        {displayed.map((t) => (
          <TransactionItem key={t.id} transaction={t} />
        ))}
      </div>
    </div>
  );
}
