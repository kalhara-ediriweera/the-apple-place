"use client";

import React from "react";
import Link from "next/link";
import {
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { KandyanFiligreeBorder } from "@/components/KandyanMotifs";
import { ThemeLogo } from "@/components/ThemeLogo";
import { STORE_INFO } from "@/lib/constants";
import { buildWhatsAppGeneralUrl } from "@/lib/format";

export function ContactAndFooter() {
  return (
    <footer
      id="contact"
      className="bg-[#FBF7EE] dark:bg-[#0B0B0F] border-t border-[#FDEBD0] dark:border-white/10 transition-colors duration-300"
    >
      {/* Contact & Direct Consultation Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="rounded-3xl p-6 sm:p-10 bg-white dark:bg-[#141419] border border-[#FDEBD0] dark:border-[#F5B82E]/25 tap-luxury-shadow grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#D91E2A] dark:text-[#F5B82E]">
              Concierge Support • 7 Days A Week
            </span>
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#0B0B0F] dark:text-white"
              style={{ fontFamily: "var(--font-display), Georgia, serif" }}
            >
              Need Help Choosing Your Next iPhone?
            </h2>
            <p className="text-sm sm:text-base text-[#5B5852] dark:text-zinc-300 max-w-xl">
              Message our Sri Lankan Apple specialists directly on WhatsApp for
              live unit photos, 3uTools battery reports, KOKO installment
              eligibility, or instant trade-in quotes.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
            <a
              href={buildWhatsAppGeneralUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl tap-gradient-bg tap-gradient-bg-hover text-white font-bold text-sm sm:text-base shadow-lg shadow-[#D91E2A]/25 transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Chat on WhatsApp • {STORE_INFO.phoneDisplay}</span>
            </a>

            <a
              href={`mailto:${STORE_INFO.email}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#FBF7EE] dark:bg-white/5 border border-[#FDEBD0] dark:border-white/15 text-sm font-semibold text-[#0B0B0F] dark:text-white hover:border-[#D91E2A]/50 transition-colors"
            >
              <Mail className="w-4 h-4 text-[#D91E2A] dark:text-[#F5B82E]" />
              <span>{STORE_INFO.email}</span>
            </a>
          </div>
        </div>
      </div>

      <KandyanFiligreeBorder />

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#FDEBD0] dark:border-white/10 items-start">
          <div className="md:col-span-6 lg:col-span-4 space-y-4">
            <Link href="/#home" className="inline-block">
              <ThemeLogo size="md" />
            </Link>
            <p className="text-sm text-[#5B5852] dark:text-zinc-400 max-w-sm leading-relaxed">
              {STORE_INFO.tagline}. Brand New &amp; Certified Pre-Owned iPhones,
              Exchange Ok, KOKO &amp; Credit Card Payments, presented with our
              Magnetic Gift Box or Canvas Tote.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#5B5852] dark:text-zinc-400">
              <MapPin className="w-4 h-4 text-[#D91E2A] dark:text-[#F5B82E] shrink-0" />
              <span>{STORE_INFO.location}</span>
            </div>
          </div>

          <div className="md:col-span-6 lg:col-span-2 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#0B0B0F] dark:text-white">
              Quick Navigation
            </h3>
            <ul className="space-y-2 text-sm text-[#5B5852] dark:text-zinc-400">
              <li>
                <Link
                  href="/#home"
                  className="hover:text-[#D91E2A] dark:hover:text-[#F5B82E] transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/#iphones"
                  className="hover:text-[#D91E2A] dark:hover:text-[#F5B82E] transition-colors"
                >
                  Browse iPhones
                </Link>
              </li>
              <li>
                <Link
                  href="/#exchange"
                  className="hover:text-[#D91E2A] dark:hover:text-[#F5B82E] transition-colors"
                >
                  Trade-In Estimator
                </Link>
              </li>
              <li>
                <Link
                  href="/#packaging"
                  className="hover:text-[#D91E2A] dark:hover:text-[#F5B82E] transition-colors"
                >
                  Packaging &amp; Warranty
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-12 lg:col-span-6 flex flex-col sm:flex-row sm:items-start sm:justify-between lg:justify-end gap-8 lg:gap-8 xl:gap-10">
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#0B0B0F] dark:text-white">
                Direct Contact &amp; Payments
              </h3>
              <ul className="space-y-2.5 text-sm text-[#5B5852] dark:text-zinc-300">
                <li>
                  <a
                    href={`tel:+94703167070`}
                    className="inline-flex items-center gap-2 hover:text-[#D91E2A] dark:hover:text-[#F5B82E]"
                  >
                    <Phone className="w-4 h-4 text-[#D91E2A] dark:text-[#F5B82E]" />
                    <span className="font-semibold">{STORE_INFO.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${STORE_INFO.email}`}
                    className="inline-flex items-center gap-2 hover:text-[#D91E2A] dark:hover:text-[#F5B82E]"
                  >
                    <Mail className="w-4 h-4 text-[#D91E2A] dark:text-[#F5B82E]" />
                    <span>{STORE_INFO.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`https://${STORE_INFO.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-[#D91E2A] dark:hover:text-[#F5B82E]"
                  >
                    <Globe className="w-4 h-4 text-[#D91E2A] dark:text-[#F5B82E]" />
                    <span>{STORE_INFO.website}</span>
                  </a>
                </li>
              </ul>

              {/* Payment Badges */}
              <div className="pt-2">
                <p className="text-[11px] uppercase tracking-wider text-[#5B5852] dark:text-zinc-400 mb-2">
                  Accepted Payment Methods
                </p>
                <div className="flex flex-wrap gap-2">
                  {["KOKO", "VISA", "Mastercard", "Cash"].map((badge) => (
                    <span
                      key={badge}
                      className={`px-3 py-1 rounded-lg text-xs font-extrabold tracking-wide border ${badge === "KOKO"
                        ? "tap-gradient-bg text-white border-transparent"
                        : "bg-white dark:bg-[#141419] text-[#0B0B0F] dark:text-white border-[#FDEBD0] dark:border-white/15"
                        }`}
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Transparent Traditional Kandyan Heritage Emblem on Footer Side */}
            <div className="flex items-center justify-center sm:justify-end shrink-0">
              <div className="relative p-2 rounded-3xl dark:bg-[radial-gradient(circle,rgba(251,247,238,0.16)_0%,transparent_72%)]">
                <img
                  src="/images/kandyan-heritage.png"
                  alt="Traditional Sri Lankan Kandyan Heritage — 1840"
                  className="w-36 sm:w-40 lg:w-44 max-w-[176px] h-auto object-contain select-none"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#5B5852] dark:text-zinc-500">
          <p>
            © {new Date().getFullYear()} {STORE_INFO.name} (
            {STORE_INFO.website}). All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <p>
              Brand New &amp; Certified Pre-Owned iPhones • Sri Lanka
            </p>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 text-[11px] opacity-60 hover:opacity-100 hover:text-[#D91E2A] dark:hover:text-[#F5B82E] transition-all"
            >
              <ShieldCheck className="w-3 h-3" />
              <span>Admin</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
