"use client";

import { MoreHorizontal, Eye, EyeOff, Snowflake, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";

const tierGradients = {
  standard: "from-slate-600 to-slate-800",
  gold: "from-amber-500 to-yellow-600",
  platinum: "from-slate-700 via-blue-900 to-slate-900",
};

export function BankCard({ card, onToggleFreeze }) {
  const [showFull, setShowFull] = useState(false);
  const gradient = tierGradients[card.card_tier];

  return (
    <div className={cn(
      "relative overflow-hidden rounded-2xl p-6 text-white bg-gradient-to-br shadow-xl card-hover aspect-video max-w-sm",
      gradient,
      card.is_frozen && "opacity-70 grayscale"
    )}>
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-4 right-4 h-32 w-32 rounded-full border-2 border-white" />
        <div className="absolute top-12 right-12 h-24 w-24 rounded-full border-2 border-white" />
        <div className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full border border-white" />
      </div>

      <div className="relative h-full flex flex-col justify-between">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs text-white/60 uppercase tracking-wider font-medium">Chase Bank</p>
            <p className="text-xs text-white/80 mt-0.5 font-medium capitalize">{card.card_tier} {card.is_virtual ? "· Virtual" : ""}</p>
          </div>
          <div className="flex items-center gap-2">
            {card.is_frozen && <Badge variant="info" size="sm"><Snowflake className="h-3 w-3" /> Frozen</Badge>}
            <div className="h-8 w-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <Zap className="h-4 w-4 text-white" />
            </div>
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <p className="text-base font-mono tracking-widest">
              {showFull ? `4242 4242 4242 ${card.card_number_last4}` : `•••• •••• •••• ${card.card_number_last4}`}
            </p>
            <button
              onClick={() => setShowFull(!showFull)}
              className="p-1 rounded hover:bg-white/20 transition-colors"
            >
              {showFull ? <EyeOff className="h-3.5 w-3.5 text-white/70" /> : <Eye className="h-3.5 w-3.5 text-white/70" />}
            </button>
          </div>
        </div>

        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs text-white/60 uppercase tracking-wider">Card Holder</p>
            <p className="text-sm font-semibold">{card.holder_name}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-white/60 uppercase tracking-wider">Expires</p>
            <p className="text-sm font-semibold">
              {String(card.expiry_month).padStart(2, "0")}/{card.expiry_year}
            </p>
          </div>
          <div className="flex items-center">
            <div className="h-6 w-10 rounded-full bg-white/20 flex items-center justify-center">
              <span className="text-xs font-bold capitalize">{card.card_type.toUpperCase()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CardActions({ card, onToggleFreeze }) {
  const actions = [
    {
      label: card.is_frozen ? "Unfreeze Card" : "Freeze Card",
      icon: Snowflake,
      action: () => onToggleFreeze(card.id),
      color: card.is_frozen ? "text-emerald-600" : "text-blue-600",
      bg: card.is_frozen ? "bg-emerald-50 dark:bg-emerald-900/20" : "bg-blue-50 dark:bg-blue-900/20",
    },
  ];

  return (
    <div className="glass-card rounded-2xl p-4">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Card Settings</h4>
        <button className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
          <MoreHorizontal className="h-4 w-4 text-slate-400" />
        </button>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between py-2">
          <span className="text-xs text-slate-600 dark:text-slate-400">Spending limit</span>
          <span className="text-xs font-semibold text-slate-900 dark:text-white">
            ${card.spending_limit?.toLocaleString() ?? "Unlimited"}
          </span>
        </div>
        <div className="flex items-center justify-between py-2">
          <span className="text-xs text-slate-600 dark:text-slate-400">Card type</span>
          <span className="text-xs font-semibold text-slate-900 dark:text-white capitalize">{card.card_tier}</span>
        </div>

        {actions.map((a) => (
          <button
            key={a.label}
            onClick={a.action}
            className={cn("flex items-center gap-2 w-full px-3 py-2 rounded-xl text-xs font-medium transition-colors", a.bg, a.color)}
          >
            <a.icon className="h-3.5 w-3.5" />
            {a.label}
          </button>
        ))}
      </div>
    </div>
  );
}
