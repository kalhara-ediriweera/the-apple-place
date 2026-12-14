"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CreditCard,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { LotusMedallion } from "@/components/KandyanMotifs";
import { STORE_INFO } from "@/lib/constants";
import { buildWhatsAppGeneralUrl } from "@/lib/format";

const TRUST_BADGES = [
  {
    icon: CreditCard,
    title: "KOKO Payment Ok",
    subtitle: "Split into 3 monthly installments",
  },
  {
    icon: RefreshCw,
    title: "Exchange Ok",
    subtitle: "Instant trade-in upgrades",
  },
  {
    icon: ShieldCheck,
    title: "Store Warranty",
    subtitle: "12-Day Phone-to-Phone & 1-Year Software",
  },
  {
    icon: Award,
    title: "High-Class Service",
    subtitle: "100% genuine diagnostic verified",
  },
];

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#FBF7EE] to-white dark:from-[#0B0B0F] dark:via-[#121218] dark:to-[#0B0B0F] pt-8 pb-16 sm:pt-12 sm:pb-24 transition-colors duration-300"
    >
      {/* Subtle luxury ambient glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full opacity-20 dark:opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(217,30,42,0.28) 0%, rgba(245,184,46,0.22) 55%, transparent 75%)",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        {/* Editorial Header */}
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/85 dark:bg-[#141419]/90 border border-[#FDEBD0] dark:border-[#F5B82E]/30 shadow-xs backdrop-blur-md">
            <LotusMedallion className="w-4 h-4 shrink-0" />
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-[#0B0B0F]/80 dark:text-white/85">
              Sri Lanka&apos;s Flagship Apple Boutique
            </span>
            <Sparkles className="w-3.5 h-3.5 text-[#F5B82E]" />
          </div>

          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0B0B0F] dark:text-white leading-[1.08]"
            style={{ fontFamily: "var(--font-display), Georgia, serif" }}
          >
            Your Trusted{" "}
            <span className="tap-gradient-text">iPhone Destination</span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#5B5852] dark:text-zinc-300 leading-relaxed">
            Discover Brand New &amp; Certified Pre-Owned iPhones in Sri Lanka.
            Verified battery health,{" "}
            <span className="font-semibold text-[#0B0B0F] dark:text-white">
              KOKO &amp; Credit Card
            </span>{" "}
            installments, seamless trade-in upgrades, and our signature Kandyan
            Magnetic Gift Box or Canvas Tote with every purchase.
          </p>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-1">
            <Link
              href="#iphones"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full tap-gradient-bg tap-gradient-bg-hover text-white font-semibold text-sm sm:text-base shadow-lg shadow-[#D91E2A]/25 transition-all hover:scale-[1.02]"
            >
              <span>Browse iPhones</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href={buildWhatsAppGeneralUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white dark:bg-[#141419] border border-[#FDEBD0] dark:border-white/20 text-[#0B0B0F] dark:text-white font-semibold text-sm sm:text-base hover:border-[#D91E2A] dark:hover:border-[#F5B82E] shadow-sm transition-all hover:scale-[1.02]"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>WhatsApp Us • {STORE_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>

        {/* Centerpiece Attached Hero Banner (hero-cover.jpg) — Uncropped 16:9 Showcase */}
        <div className="relative max-w-6xl mx-auto">
          <div className="relative rounded-2xl sm:rounded-3xl p-2 sm:p-3 bg-white/75 dark:bg-[#141419]/85 backdrop-blur-xl border border-[#FDEBD0] dark:border-[#F5B82E]/30 tap-luxury-shadow">
            {/* Subtle glassmorphic top status strip above the banner */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 mb-2 rounded-xl bg-[#FBF7EE]/90 dark:bg-white/[0.04] border border-[#FDEBD0]/80 dark:border-white/10 text-xs">
              <div className="flex items-center gap-2 font-medium text-[#0B0B0F] dark:text-white">
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>In-Stock Tangalle &amp; Islandwide Express Delivery</span>
              </div>
              <div className="flex items-center gap-3 text-[#5B5852] dark:text-zinc-300 font-medium">
                <span>Brand New &amp; Pre-Owned</span>
                <span className="text-[#D91E2A] dark:text-[#F5B82E]">•</span>
                <span>Credit Cards Accepted</span>
              </div>
            </div>

            {/* Exact 16:9 aspect container with object-contain so zero artwork/text is ever cropped */}
            <div className="relative w-full aspect-[16/9] rounded-xl sm:rounded-2xl overflow-hidden bg-[#0B0B0F]">
              <img
                src="/images/hero-cover.jpg"
                alt="The Apple Place — Your Trusted iPhone Destination Sri Lankan Kandyan Lotus Banner"
                className="w-full h-full object-contain select-none"
              />
            </div>

            {/* Glassmorphic Trust Bar docked cleanly beneath the image (never covers banner text) */}
            <div className="mt-3 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
              {TRUST_BADGES.map((badge) => {
                const Icon = badge.icon;
                return (
                  <div
                    key={badge.title}
                    className="flex items-center gap-3 px-3.5 py-3 rounded-xl sm:rounded-2xl bg-white/90 dark:bg-[#1A1A22]/90 border border-[#FDEBD0] dark:border-white/10 backdrop-blur-md"
                  >
                    <div className="w-9 h-9 rounded-xl tap-gradient-bg flex items-center justify-center shrink-0 text-white shadow-xs">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-bold text-[#0B0B0F] dark:text-white truncate">
                        {badge.title}
                      </p>
                      <p className="text-[11px] text-[#5B5852] dark:text-zinc-400 truncate">
                        {badge.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
