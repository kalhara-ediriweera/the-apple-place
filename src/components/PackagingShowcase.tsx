import React from "react";
import {
  CheckCircle2,
  CreditCard,
  Gift,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { LiyaVelaDivider } from "@/components/KandyanMotifs";

const LUXURY_PILLARS = [
  {
    icon: ShieldCheck,
    title: "100% Genuine Apple Units",
    description:
      "Every iPhone is verified through 3uTools diagnostics, Apple serial verification, and True Tone / Face ID hardware testing with zero replaced components.",
  },
  {
    icon: CreditCard,
    title: "KOKO & Credit Card Installments",
    description:
      "Pay effortlessly in 3 interest-free installments with KOKO, or swipe Visa & Mastercard credit cards with flexible installment plans.",
  },
  {
    icon: Truck,
    title: "Islandwide Delivery / Store Pickup",
    description:
      "Same-day personal hand delivery across Colombo & suburbs, plus insured next-day express courier anywhere across Sri Lanka.",
  },
  {
    icon: Gift,
    title: "Signature Kandyan Gift Packaging",
    description:
      "Every device is presented inside our bespoke white Kandyan magnetic gift box accompanied by our reusable red-handle canvas tote bag.",
  },
];

export function PackagingShowcase() {
  return (
    <section
      id="packaging"
      className="py-16 sm:py-24 bg-white dark:bg-[#0B0B0F] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <LiyaVelaDivider />
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D91E2A] dark:text-[#F5B82E]">
            Heritage Meets Precision
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B0B0F] dark:text-white"
            style={{ fontFamily: "var(--font-display), Georgia, serif" }}
          >
            Signature Unboxing &amp; Luxury Experience
          </h2>
          <p className="text-sm sm:text-base text-[#5B5852] dark:text-zinc-300">
            Receiving an iPhone from The Apple Place is a celebration of Sri
            Lankan craftsmanship — crafted for gifting, protection, and lasting
            peace of mind.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Attached Image 4: packaging-showcase.jpg */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl p-2.5 sm:p-3.5 bg-[#FBF7EE] dark:bg-[#141419] border border-[#FDEBD0] dark:border-[#F5B82E]/25 tap-luxury-shadow">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-white">
                <img
                  src="/images/packaging-showcase.jpg"
                  alt="The Apple Place Signature Kandyan Magnetic Gift Box and Red-Handle Canvas Tote Bag"
                  className="w-full h-full object-contain select-none"
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white dark:bg-[#0B0B0F] border border-[#FDEBD0] dark:border-white/10 text-xs">
                <span className="inline-flex items-center gap-1.5 font-bold text-[#0B0B0F] dark:text-white">
                  <CheckCircle2 className="w-4 h-4 text-[#D91E2A] dark:text-[#F5B82E]" />
                  Complimentary With Every iPhone Purchase
                </span>
                <span className="text-[#5B5852] dark:text-zinc-400 font-medium">
                  Magnetic Gift Box + Canvas Tote
                </span>
              </div>
            </div>
          </div>

          {/* 4 Luxury Trust Pillars */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {LUXURY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="p-6 rounded-3xl bg-[#FBF7EE] dark:bg-[#141419] border border-[#FDEBD0] dark:border-white/10 hover:border-[#D91E2A]/40 dark:hover:border-[#F5B82E]/40 transition-all space-y-3"
                >
                  <div className="w-11 h-11 rounded-2xl tap-gradient-bg text-white flex items-center justify-center shadow-md shadow-[#D91E2A]/20">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0B0B0F] dark:text-white leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5B5852] dark:text-zinc-300 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
