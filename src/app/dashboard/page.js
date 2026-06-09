"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, ArrowLeftRight } from "lucide-react";
import { createClient } from "@/lib/supabaseClient";

export default function DashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();

    const checkAuth = async () => {
      const { data } = await supabase.auth.getSession();
      const user = data?.session?.user ?? null;
      if (!user) {
        router.push("/login");
        return;
      }
      setLoading(false);
    };

    checkAuth();


    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session?.user) {
        router.push("/login");
      }
    });

    return () => authListener?.subscription?.unsubscribe?.();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-10 dark:bg-slate-950">
        <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-xl dark:border-slate-700 dark:bg-slate-900">
          <p className="text-lg font-medium text-slate-900 dark:text-white">Checking authentication...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 dark:bg-slate-950">
      <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-xl dark:border-slate-700 dark:bg-slate-900">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-600">
          <LayoutDashboard className="h-8 w-8" />
        </div>
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Dashboard is now the home page</h1>
        <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
          Use the roots page to access the full dashboard and switch between sections.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Go to home
          <ArrowLeftRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

