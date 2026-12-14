"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowRightLeft,
  BatteryCharging,
  CheckCircle2,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { useInventory } from "@/components/InventoryProvider";
import { LiyaVelaDivider } from "@/components/KandyanMotifs";
import {
  buildWhatsAppExchangeUrl,
  formatLkr,
  getEffectivePrice,
  getKokoInstallment,
} from "@/lib/format";

interface TradeInBase {
  model: string;
  baseLkr: number;
}

const TRADE_IN_MODELS: TradeInBase[] = [
  { model: "iPhone 15 Pro Max", baseLkr: 245000 },
  { model: "iPhone 15 Pro", baseLkr: 210000 },
  { model: "iPhone 15", baseLkr: 165000 },
  { model: "iPhone 14 Pro Max", baseLkr: 185000 },
  { model: "iPhone 14 Pro", baseLkr: 160000 },
  { model: "iPhone 14", baseLkr: 122000 },
  { model: "iPhone 13 Pro Max", baseLkr: 142000 },
  { model: "iPhone 13 Pro", baseLkr: 125000 },
  { model: "iPhone 13", baseLkr: 105000 },
  { model: "iPhone 12 Pro Max", baseLkr: 98000 },
  { model: "iPhone 12", baseLkr: 72000 },
  { model: "iPhone 11", baseLkr: 54000 },
];

const TRADE_IN_STORAGES = [
  { label: "64GB", multiplier: 0.92 },
  { label: "128GB", multiplier: 1.0 },
  { label: "256GB", multiplier: 1.09 },
  { label: "512GB", multiplier: 1.18 },
  { label: "1TB", multiplier: 1.25 },
];

const TRADE_IN_CONDITIONS = [
  {
    label: "Mint / Flawless",
    desc: "Zero scratches, 100% original parts, Face ID & True Tone working",
    factor: 1.0,
  },
  {
    label: "Good / Light Marks",
    desc: "Micro wear from case use, clean screen, fully functional",
    factor: 0.91,
  },
  {
    label: "Fair / Visible Wear",
    desc: "Noticeable frame scuffs or minor display wear, works normally",
    factor: 0.8,
  },
  {
    label: "Cracked Glass / Issue",
    desc: "Needs glass, battery, or sensor repair upon inspection",
    factor: 0.6,
  },
];

export function ExchangeEstimator() {
  const { products } = useInventory();
  const [currentModel, setCurrentModel] = useState("iPhone 13");
  const [storage, setStorage] = useState("128GB");
  const [batteryHealth, setBatteryHealth] = useState(88);
  const [condition, setCondition] = useState("Mint / Flawless");
  const [targetId, setTargetId] = useState<string>("");

  const upgradeOptions = useMemo(
    () =>
      products.filter(
        (p) => p.series !== "Accessories" && p.stockStatus !== "Sold Out"
      ),
    [products]
  );

  const selectedTarget = useMemo(
    () => upgradeOptions.find((p) => p.id === targetId) ?? null,
    [upgradeOptions, targetId]
  );

  const estimate = useMemo(() => {
    const modelBase =
      TRADE_IN_MODELS.find((m) => m.model === currentModel)?.baseLkr ?? 100000;
    const storageMult =
      TRADE_IN_STORAGES.find((s) => s.label === storage)?.multiplier ?? 1.0;
    const conditionMult =
      TRADE_IN_CONDITIONS.find((c) => c.label === condition)?.factor ?? 1.0;

    // Battery adjustment relative to 90%
    const bhFactor =
      batteryHealth >= 95
        ? 1.04
        : batteryHealth >= 88
        ? 1.0
        : batteryHealth >= 80
        ? 0.92
        : 0.82;

    const mid =
      Math.round((modelBase * storageMult * conditionMult * bhFactor) / 1000) *
      1000;
    const min = Math.max(25000, Math.round((mid * 0.94) / 1000) * 1000);
    const max = Math.round((mid * 1.05) / 1000) * 1000;

    return { min, max, mid };
  }, [currentModel, storage, batteryHealth, condition]);

  const targetPrice = selectedTarget ? getEffectivePrice(selectedTarget) : 0;
  const estBalance = selectedTarget
    ? Math.max(0, targetPrice - estimate.mid)
    : 0;

  return (
    <section
      id="exchange"
      className="py-16 sm:py-24 bg-[#FBF7EE] dark:bg-[#111116] border-y border-[#FDEBD0] dark:border-white/10 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <LiyaVelaDivider />
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D91E2A] dark:text-[#F5B82E]">
            Exchange Ok • Instant Upgrade
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B0B0F] dark:text-white"
            style={{ fontFamily: "var(--font-display), Georgia, serif" }}
          >
            Interactive Trade-In Estimator
          </h2>
          <p className="text-sm sm:text-base text-[#5B5852] dark:text-zinc-300">
            Upgrade to a newer iPhone effortlessly. Select your current
            iPhone&apos;s specs for an instant LKR valuation and send your quote
            straight to our desk on WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Left Form Controls */}
          <div className="lg:col-span-7 rounded-3xl p-6 sm:p-8 bg-white dark:bg-[#141419] border border-[#FDEBD0] dark:border-white/10 tap-luxury-shadow space-y-6">
            {/* Current Model & Upgrade Target */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label
                  htmlFor="trade-in-model"
                  className="block text-xs font-bold uppercase tracking-wider text-[#5B5852] dark:text-zinc-400"
                >
                  1. Your Current iPhone
                </label>
                <select
                  id="trade-in-model"
                  value={currentModel}
                  onChange={(e) => setCurrentModel(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#FBF7EE] dark:bg-[#0B0B0F] border border-[#FDEBD0] dark:border-white/15 text-sm font-semibold text-[#0B0B0F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D91E2A]/40 cursor-pointer"
                >
                  {TRADE_IN_MODELS.map((m) => (
                    <option key={m.model} value={m.model}>
                      {m.model}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="trade-in-target"
                  className="block text-xs font-bold uppercase tracking-wider text-[#5B5852] dark:text-zinc-400"
                >
                  Upgrade To (Optional)
                </label>
                <select
                  id="trade-in-target"
                  value={targetId}
                  onChange={(e) => setTargetId(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#FBF7EE] dark:bg-[#0B0B0F] border border-[#FDEBD0] dark:border-white/15 text-sm font-semibold text-[#0B0B0F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D91E2A]/40 cursor-pointer"
                >
                  <option value="">Just Check My Trade-In Value</option>
                  {upgradeOptions.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.modelName} ({item.storage} • {item.condition}) —{" "}
                      {formatLkr(getEffectivePrice(item))}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Storage Pills */}
            <div className="space-y-2">
              <span className="block text-xs font-bold uppercase tracking-wider text-[#5B5852] dark:text-zinc-400">
                2. Storage Capacity
              </span>
              <div className="flex flex-wrap gap-2">
                {TRADE_IN_STORAGES.map((s) => {
                  const active = storage === s.label;
                  return (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => setStorage(s.label)}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                        active
                          ? "tap-gradient-bg text-white border-transparent shadow-sm"
                          : "bg-[#FBF7EE] dark:bg-[#0B0B0F] text-[#0B0B0F] dark:text-zinc-300 border-[#FDEBD0] dark:border-white/10 hover:border-[#D91E2A]/50"
                      }`}
                    >
                      {s.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Battery Health Slider */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="trade-in-bh"
                  className="text-xs font-bold uppercase tracking-wider text-[#5B5852] dark:text-zinc-400 flex items-center gap-1.5"
                >
                  <BatteryCharging className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  3. Battery Health Percentage
                </label>
                <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-[#0B0B0F] text-white dark:bg-[#F5B82E] dark:text-[#0B0B0F]">
                  {batteryHealth}% BH
                </span>
              </div>
              <input
                id="trade-in-bh"
                type="range"
                min={75}
                max={100}
                value={batteryHealth}
                onChange={(e) => setBatteryHealth(Number(e.target.value))}
                className="w-full accent-[#D91E2A] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-[#5B5852] dark:text-zinc-500">
                <span>75% (Service Needed)</span>
                <span>88% (Good)</span>
                <span>100% (Peak)</span>
              </div>
            </div>

            {/* Condition Selector */}
            <div className="space-y-2">
              <span className="block text-xs font-bold uppercase tracking-wider text-[#5B5852] dark:text-zinc-400">
                4. Physical &amp; Functional Condition
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {TRADE_IN_CONDITIONS.map((c) => {
                  const active = condition === c.label;
                  return (
                    <button
                      key={c.label}
                      type="button"
                      onClick={() => setCondition(c.label)}
                      className={`text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                        active
                          ? "bg-[#FBF7EE] dark:bg-[#1E1A18] border-[#D91E2A] dark:border-[#F5B82E] ring-1 ring-[#D91E2A]/30"
                          : "bg-white dark:bg-[#0B0B0F] border-[#FDEBD0] dark:border-white/10 hover:border-[#D91E2A]/40"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-[#0B0B0F] dark:text-white">
                          {c.label}
                        </span>
                        {active && (
                          <CheckCircle2 className="w-4 h-4 text-[#D91E2A] dark:text-[#F5B82E] shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-[#5B5852] dark:text-zinc-400 mt-1 leading-snug">
                        {c.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Live Estimate Summary Card */}
          <div className="lg:col-span-5 rounded-3xl p-6 sm:p-8 bg-[#0B0B0F] dark:bg-[#141419] text-white border border-[#F5B82E]/30 tap-luxury-shadow flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-[#F5B82E]">
                <ArrowRightLeft className="w-3.5 h-3.5" />
                <span>Instant Sri Lanka Valuation</span>
              </div>

              <div>
                <p className="text-xs uppercase tracking-widest text-zinc-400">
                  Estimated Trade-In Range
                </p>
                <p className="text-3xl sm:text-4xl font-extrabold tap-gradient-text mt-1.5">
                  {formatLkr(estimate.min)} – {formatLkr(estimate.max)}
                </p>
                <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                  For your{" "}
                  <strong className="text-white">
                    {currentModel} ({storage}, {batteryHealth}% BH, {condition})
                  </strong>
                  . Final trade-in price is confirmed after a quick 5-minute
                  physical &amp; diagnostic check.
                </p>
              </div>

              {selectedTarget && (
                <div className="rounded-2xl p-4 bg-white/[0.06] border border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-xs text-zinc-300">
                    <span>Selected Upgrade</span>
                    <span className="font-semibold text-white">
                      {selectedTarget.modelName} ({selectedTarget.storage})
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-zinc-300">
                    <span>Store Price</span>
                    <span>{formatLkr(targetPrice)}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-emerald-400">
                    <span>Est. Trade-In Credit</span>
                    <span>- {formatLkr(estimate.mid)}</span>
                  </div>
                  <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                    <span className="text-sm font-bold text-white">
                      Est. Balance to Pay
                    </span>
                    <span className="text-xl font-extrabold text-[#F5B82E]">
                      {formatLkr(estBalance)}
                    </span>
                  </div>
                  {estBalance > 0 && (
                    <p className="text-[11px] text-zinc-400">
                      Split balance via KOKO: 3 ×{" "}
                      <span className="text-white font-semibold">
                        {formatLkr(getKokoInstallment(estBalance))}
                      </span>
                      /mo
                    </p>
                  )}
                </div>
              )}

              <ul className="space-y-2 text-xs text-zinc-300">
                <li className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#F5B82E] shrink-0" />
                  <span>Full data transfer assistance included free</span>
                </li>
                <li className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#F5B82E] shrink-0" />
                  <span>Original box boosts trade-in valuation even higher</span>
                </li>
                <li className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#F5B82E] shrink-0" />
                  <span>Pay remaining balance via KOKO, Card, or Cash</span>
                </li>
              </ul>
            </div>

            <a
              href={buildWhatsAppExchangeUrl({
                currentModel,
                storage,
                batteryHealth,
                condition,
                targetModel: selectedTarget
                  ? `${selectedTarget.modelName} (${selectedTarget.storage})`
                  : undefined,
                estimatedMin: estimate.min,
                estimatedMax: estimate.max,
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-2xl tap-gradient-bg tap-gradient-bg-hover text-white font-bold text-sm sm:text-base shadow-lg shadow-[#D91E2A]/30 transition-all hover:scale-[1.01]"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Send Exchange Quote via WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
