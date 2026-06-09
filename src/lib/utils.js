import {
  DollarSign,
  ShoppingBag,
  CreditCard,
  Activity,
  ShieldCheck,
  Receipt,
  ArrowUpRight,
  ArrowDownLeft,
  Truck,
  Gift,
} from "lucide-react";

export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function formatCurrency(amount = 0, currency = "USD", compact = false) {
  const value = typeof amount === "string" ? parseFloat(amount) || 0 : amount || 0;
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  });
  const formatted = formatter.format(value);
  return compact ? formatted.replace(/\.00$/, "") : formatted;
}

export function formatAccountNumber(value = "") {
  const text = String(value || "");
  return text.length >= 4 ? `**** ${text.slice(-4)}` : text;
}

export function formatDate(value, type = "relative") {
  const date = value ? new Date(value) : new Date();
  if (Number.isNaN(date.getTime())) return "Unknown";
  if (type === "relative") {
    const diff = Date.now() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return "just now";
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  }
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function getCategoryColor(category) {
  const map = {
    groceries: "#34D399",
    utilities: "#60A5FA",
    travel: "#F97316",
    entertainment: "#A855F7",
    shopping: "#F43F5E",
    salary: "#22C55E",
    transfer: "#3B82F6",
    other: "#94A3B8",
  };
  return map[category] || "#94A3B8";
}

export function getCategoryIcon(category) {
  const map = {
    groceries: ShoppingBag,
    utilities: Truck,
    travel: Activity,
    entertainment: Gift,
    shopping: CreditCard,
    salary: ShieldCheck,
    transfer: ArrowUpRight,
    other: Receipt,
  };

  const Icon = map[category] || Receipt;
  return <Icon className="h-4 w-4 text-current" />;
}

export function generateMockAccounts() {
  return [
    {
      id: "checking-1",
      account_type: "checking",
      balance: 14520.33,
      currency: "USD",
      account_number: "1029384756",
    },
    {
      id: "savings-1",
      account_type: "savings",
      balance: 48200.85,
      currency: "USD",
      account_number: "5647382910",
    },
    {
      id: "investment-1",
      account_type: "investment",
      balance: 32100.4,
      currency: "USD",
      account_number: "3091827465",
    },
  ];
}

export function generateMockTransactions() {
  return [
    {
      id: "txn-1",
      description: "Spotify subscription",
      merchant_name: "Spotify",
      amount: 12.99,
      currency: "USD",
      type: "debit",
      status: "completed",
      category: "entertainment",
      created_at: new Date(Date.now() - 3600 * 1000 * 3).toISOString(),
    },
    {
      id: "txn-2",
      description: "Salary deposit",
      merchant_name: "Acme Corp",
      amount: 5600,
      currency: "USD",
      type: "credit",
      status: "completed",
      category: "salary",
      created_at: new Date(Date.now() - 3600 * 1000 * 22).toISOString(),
    },
    {
      id: "txn-3",
      description: "Grocery run",
      merchant_name: "Whole Foods",
      amount: 94.78,
      currency: "USD",
      type: "debit",
      status: "completed",
      category: "groceries",
      created_at: new Date(Date.now() - 3600 * 1000 * 26).toISOString(),
    },
    {
      id: "txn-4",
      description: "Electric bill",
      merchant_name: "Utility Co",
      amount: 142.5,
      currency: "USD",
      type: "debit",
      status: "pending",
      category: "utilities",
      created_at: new Date(Date.now() - 3600 * 1000 * 48).toISOString(),
    },
  ];
}

export function generateChartData() {
  return [
    { month: "Jan", income: 4500, expenses: 2800 },
    { month: "Feb", income: 5200, expenses: 2900 },
    { month: "Mar", income: 5800, expenses: 3200 },
    { month: "Apr", income: 6000, expenses: 3500 },
    { month: "May", income: 6400, expenses: 3300 },
    { month: "Jun", income: 7000, expenses: 3600 },
  ];
}

export function generateSpendingInsights() {
  return [
    { category: "groceries", amount: 780, percentage: 28 },
    { category: "utilities", amount: 420, percentage: 15 },
    { category: "travel", amount: 520, percentage: 18 },
    { category: "entertainment", amount: 360, percentage: 13 },
    { category: "shopping", amount: 500, percentage: 18 },
  ];
}

export function generateMockCards() {
  return [
    {
      id: "card-1",
      holder_name: "Alex Kim",
      card_number_last4: "3421",
      card_type: "credit",
      card_tier: "platinum",
      expiry_month: 10,
      expiry_year: 28,
      is_virtual: false,
      is_frozen: false,
      spending_limit: 10000,
    },
    {
      id: "card-2",
      holder_name: "Alex Kim",
      card_number_last4: "5592",
      card_type: "debit",
      card_tier: "gold",
      expiry_month: 3,
      expiry_year: 27,
      is_virtual: true,
      is_frozen: false,
      spending_limit: 7000,
    },
  ];
}
