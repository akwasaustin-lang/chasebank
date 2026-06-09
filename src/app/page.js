"use client";

import { useEffect, useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Menu, X } from "lucide-react";
import { QuickActions } from "@/components/Quickactions";
import {
  formatCurrency,
  formatDate,
  generateMockAccounts,
  generateMockCards,
  generateMockTransactions,
} from "@/lib/utils";
import { createClient } from "@/lib/supabaseClient";

const sections = ["Overview", "Accounts", "Transactions", "Cards", "Settings"];

export default function Home() {
  const [selectedSection, setSelectedSection] = useState("Overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [accounts] = useState(() => generateMockAccounts());
  const [cards, setCards] = useState(() => generateMockCards());
  const [selectedCardId, setSelectedCardId] = useState(() => cards[0]?.id || "");
  const [transactions] = useState(() => generateMockTransactions());

  const totalBalance = 2600000;
  const availableCards = cards.length ? cards : generateMockCards();
  const selectedCard = availableCards.find((card) => card.id === selectedCardId) || availableCards[0];
  const extraTopTransactions = [
    {
      id: "txn-top-1",
      description: "Money in",
      merchant_name: "John Doe",
      amount: 10000,
      currency: "USD",
      type: "credit",
      status: "completed",
      category: "other",
      created_at: new Date(Date.now() - 3600 * 1000 * 0.5).toISOString(),
    },
    {
      id: "txn-top-2",
      description: "Money in",
      merchant_name: "Jane Smith",
      amount: 12000,
      currency: "USD",
      type: "credit",
      status: "completed",
      category: "other",
      created_at: new Date(Date.now() - 3600 * 1000 * 1).toISOString(),
    },
  ];
  const recentTransactions = [...extraTopTransactions, ...transactions].slice(0, 6);
  const cardHolderName = profile?.full_name || selectedCard.holder_name;

  const toggleFreeze = (id) => {
    setCards((current) => current.map((card) => (card.id === id ? { ...card, is_frozen: !card.is_frozen } : card)));
  };

  useEffect(() => {
    const supabase = createClient();

    const loadProfile = async (sessionUser) => {
      if (!sessionUser) {
        setProfile(null);
        return;
      }

      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("full_name, email, phone")
        .eq("id", sessionUser.id)
        .single();

      if (!profileError) {
        setProfile(profileData);
      }
    };

    const fetchSession = async () => {
      setAuthLoading(true);
      const { data } = await supabase.auth.getSession();
      const sessionUser = data?.session?.user ?? null;
      setUser(sessionUser);
      await loadProfile(sessionUser);
      setAuthLoading(false);
    };

    fetchSession();

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      const sessionUser = session?.user ?? null;
      setUser(sessionUser);
      if (sessionUser) {
        loadProfile(sessionUser);
      } else {
        setProfile(null);
      }
    });

    return () => authListener?.subscription?.unsubscribe?.();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
      <div className="flex flex-col md:flex-row">
        <Sidebar selectedSection={selectedSection} onSelectSection={setSelectedSection} />

        <main className="flex-1">
          <div className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/95">
            <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Chase Bank Dashboard</p>
                <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">{selectedSection}</h1>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {authLoading
                    ? "Loading account..."
                    : user
                    ? `Signed in as ${profile?.full_name || user.email}`
                    : "Not signed in. Please log in to access your profile."}
                </p>
              </div>
              <div className="hidden flex-wrap gap-2 md:flex">
                {sections.map((section) => (
                  <button
                    key={section}
                    type="button"
                    onClick={() => setSelectedSection(section)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                      selectedSection === section
                        ? "bg-blue-600 text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                    }`}
                  >
                    {section}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2 md:hidden">
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(true)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open navigation</span>
                </button>
              </div>
            </div>
          </div>

          <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 pb-24">
            {selectedSection === "Overview" && (
              <section className="space-y-6">
                <div className="grid gap-4 lg:grid-cols-3">
                  <div className="glass-card rounded-3xl p-6">
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Balance</p>
                    <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">{formatCurrency(totalBalance)}</p>
                    <p className="mt-2 text-sm font-medium text-red-600 dark:text-red-400 slide-in-danger">
                      You must have deposited at least $20,000 before you can withdraw funds.
                    </p>
                  </div>
                  <div className="glass-card rounded-3xl p-6">
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Active Cards</p>
                    <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">{availableCards.length}</p>
                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Manage cards from one central place.</p>
                  </div>
                  <div className="glass-card rounded-3xl p-6">
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Transactions</p>
                    <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">{transactions.length}</p>
                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Recent transaction insights.</p>
                  </div>
                </div>

                <QuickActions />

                <div className="grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
                  <div className="space-y-6">
                    <div className="glass-card rounded-3xl p-6">
                      <div className="flex items-center justify-between gap-4 mb-5">
                        <div>
                          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Recent transactions</h2>
                          <p className="text-sm text-slate-500 dark:text-slate-400">Latest activity from your accounts.</p>
                        </div>
                      </div>
                      <div className="space-y-3">
                        {recentTransactions.map((transaction) => (
                          <div key={transaction.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900">
                            <div className="flex items-center justify-between gap-3">
                              <div>
                                <p className="font-semibold text-slate-900 dark:text-white">{transaction.description}</p>
                                <p className="text-xs text-slate-500 dark:text-slate-400">{transaction.merchant_name || transaction.category}</p>
                              </div>
                              <div className={`text-sm font-semibold ${transaction.type === "credit" ? "text-emerald-600" : transaction.type === "transfer" ? "text-blue-600" : "text-slate-900 dark:text-white"}`}>
                                {transaction.type === "credit" ? "+" : transaction.type === "transfer" ? "⇄ " : "-"}{formatCurrency(transaction.amount, transaction.currency)}
                              </div>
                            </div>
                            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{formatDate(transaction.created_at, "relative")}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="glass-card rounded-3xl p-6">
                      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Featured card</h2>
                      <div className="mt-4 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-700 p-6 text-white shadow-xl">
                        <p className="text-xs uppercase tracking-[0.2em] text-slate-300">{selectedCard.card_tier} card</p>
                        <p className="mt-6 text-2xl font-semibold tracking-tight">•••• •••• •••• {selectedCard.card_number_last4}</p>
                        <p className="mt-4 text-sm text-slate-300">{cardHolderName}</p>
                        <p className="mt-2 text-xs text-slate-400">Expires {String(selectedCard.expiry_month).padStart(2, "0")}/{selectedCard.expiry_year}</p>
                        <button
                          type="button"
                          onClick={() => toggleFreeze(selectedCard.id)}
                          className="mt-6 inline-flex items-center justify-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
                        >
                          {selectedCard.is_frozen ? "Unfreeze card" : "Freeze card"}
                        </button>
                      </div>
                    </div>

                    <div className="glass-card rounded-3xl p-6">
                      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Quick summary</h2>
                      <ul className="mt-4 space-y-3 text-sm text-slate-500 dark:text-slate-400">
                        <li>Total accounts: {accounts.length}</li>
                        <li>Open cards: {availableCards.length}</li>
                        <li>Last update: {formatDate(new Date(), "relative")}</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {selectedSection === "Accounts" && (
              <section className="space-y-6">
                <div className="glass-card rounded-3xl p-6">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Accounts</h2>
                      <p className="text-sm text-slate-500 dark:text-slate-400">Manage all of your accounts in one place.</p>
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">{accounts.length} accounts</span>
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {accounts.map((account) => (
                      <div key={account.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                        <p className="text-xs uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">{account.account_type}</p>
                        <p className="mt-3 text-2xl font-semibold text-slate-900 dark:text-white">{formatCurrency(account.balance, account.currency)}</p>
                        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{account.bank_name}</p>
                        <p className="mt-3 text-xs text-slate-400 dark:text-slate-500">Acct ending {account.account_number.slice(-4)}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {selectedSection === "Transactions" && (
              <section className="space-y-6">
                <div className="glass-card rounded-3xl p-6">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Transactions</h2>
                      <p className="text-sm text-slate-500 dark:text-slate-400">Review your latest spending and income.</p>
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">{transactions.length} items</span>
                  </div>

                  <div className="mt-6 space-y-3">
                    {transactions.map((transaction) => (
                      <div key={transaction.id} className="flex items-center justify-between rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-white">{transaction.description}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">{transaction.merchant_name || transaction.category}</p>
                          <p className="text-xs text-slate-400 dark:text-slate-500">{formatDate(transaction.created_at, "relative")}</p>
                        </div>
                        <p className={`font-semibold ${transaction.type === "credit" ? "text-emerald-600" : transaction.type === "transfer" ? "text-blue-600" : "text-slate-900 dark:text-white"}`}>
                          {transaction.type === "credit" ? "+" : transaction.type === "transfer" ? "⇄ " : "-"}{formatCurrency(transaction.amount, transaction.currency)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {selectedSection === "Cards" && (
              <section className="space-y-6">
                <div className="glass-card rounded-3xl p-6">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Cards</h2>
                      <p className="text-sm text-slate-500 dark:text-slate-400">View and manage your cards.</p>
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">{availableCards.length} cards</span>
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {availableCards.map((card) => (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() => setSelectedCardId(card.id)}
                        className={`rounded-3xl border p-4 text-left transition ${selectedCard.id === card.id ? "border-blue-500 bg-blue-50 dark:border-blue-500/40 dark:bg-blue-900/40" : "border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900"}`}
                      >
                        <p className="text-xs uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">{card.card_tier} card</p>
                        <p className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">•••• •••• •••• {card.card_number_last4}</p>
                        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">{profile?.full_name || card.holder_name}</p>
                      </button>
                    ))}
                  </div>

                  <div className="mt-6 grid gap-4 lg:grid-cols-2">
                    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                      <p className="text-sm text-slate-500 dark:text-slate-400">Selected card</p>
                      <p className="mt-4 text-xl font-semibold text-slate-900 dark:text-white">•••• •••• •••• {selectedCard.card_number_last4}</p>
                      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{cardHolderName}</p>
                      <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">Expires {String(selectedCard.expiry_month).padStart(2, "0")}/{selectedCard.expiry_year}</p>
                      <button
                        type="button"
                        onClick={() => toggleFreeze(selectedCard.id)}
                        className="mt-6 inline-flex items-center justify-center rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
                      >
                        {selectedCard.is_frozen ? "Unfreeze card" : "Freeze card"}
                      </button>
                    </div>
                    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">Card details</p>
                      <div className="mt-4 space-y-3 text-sm text-slate-500 dark:text-slate-400">
                        <div className="flex items-center justify-between">
                          <span>Status</span>
                          <span>{selectedCard.is_frozen ? "Frozen" : "Active"}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Type</span>
                          <span>{selectedCard.card_tier}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Limit</span>
                          <span>${selectedCard.spending_limit?.toLocaleString() || "—"}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {selectedSection === "Settings" && (
              <section className="glass-card rounded-3xl p-6">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Settings</h2>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Edit your preferences and account settings here.</p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {[
                    { title: "Security", description: "Manage passwords, 2FA, and sign-in methods." },
                    { title: "Notifications", description: "Control email and app notification settings." },
                    { title: "Privacy", description: "Review your data and privacy preferences." },
                    { title: "Support", description: "Contact support or view help resources." },
                  ].map((item) => (
                    <div key={item.title} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                      <p className="font-semibold text-slate-900 dark:text-white">{item.title}</p>
                      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{item.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </main>
      </div>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-slate-950/70" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative h-full w-72 overflow-y-auto bg-white p-5 shadow-2xl dark:bg-slate-950">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Navigation</h2>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl p-2 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
                <span className="sr-only">Close menu</span>
              </button>
            </div>
            <nav className="space-y-2">
              {sections.map((section) => (
                <button
                  key={section}
                  type="button"
                  onClick={() => {
                    setSelectedSection(section);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full rounded-2xl px-4 py-3 text-left text-sm font-medium transition ${
                    selectedSection === section
                      ? "bg-blue-600 text-white"
                      : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                  }`}
                >
                  {section}
                </button>
              ))}
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}

