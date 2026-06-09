"use client";

import Link from "next/link";
import { Wallet, ArrowLeftRight } from "lucide-react";

export default function AccountsPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 dark:bg-slate-950">
      <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-xl dark:border-slate-700 dark:bg-slate-900">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <Wallet className="h-8 w-8" />
        </div>
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Accounts moved to the dashboard</h1>
        <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
          Access account summaries and balances directly from the home dashboard.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Back to dashboard
          <ArrowLeftRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

