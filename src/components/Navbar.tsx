"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Menu,
  Moon,
  Search,
  Sun,
  X,
  MessageCircle,
} from "lucide-react";
import {
  NavbarKandyanTrim,
  NavbarMalWelOrnament,
} from "@/components/KandyanMotifs";
import { ThemeLogo } from "@/components/ThemeLogo";
import { useTheme } from "@/components/ThemeProvider";
import { STORE_INFO } from "@/lib/constants";
import { buildWhatsAppGeneralUrl } from "@/lib/format";

interface NavbarProps {
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
  showSearch?: boolean;
}

const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "iPhones", href: "/#iphones" },
  { label: "Exchange", href: "/#exchange" },
  { label: "Packaging & Warranty", href: "/#packaging" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar({
  searchQuery = "",
  onSearchChange,
  showSearch = true,
}: NavbarProps) {
  const { theme, toggleTheme, mounted } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const el = document.getElementById("iphones");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full overflow-hidden backdrop-blur-xl bg-gradient-to-r from-[#FBF7EE]/95 via-white/95 to-[#FBF7EE]/95 dark:from-[#161214]/95 dark:via-[#0B0B0F]/95 dark:to-[#161214]/95 transition-colors duration-300 shadow-xs">
        {/* Top & bottom Kandyan crimson-gold cultural border lines */}
        <NavbarKandyanTrim />

        {/* Left & Right symmetrical Sri Lankan "Mal Wel" floral vines */}
        <div
          className="pointer-events-none select-none absolute left-0 top-0 bottom-0 overflow-hidden w-[64px] sm:w-[125px] md:w-[145px] lg:w-[132px] xl:w-[178px] 2xl:w-[236px] flex items-center opacity-90 sm:opacity-95 [mask-image:linear-gradient(to_right,black_72%,transparent_100%)]"
          aria-hidden="true"
        >
          <NavbarMalWelOrnament side="left" className="h-20 w-[232px] shrink-0" />
        </div>
        <div
          className="pointer-events-none select-none absolute right-0 top-0 bottom-0 overflow-hidden w-[64px] sm:w-[125px] md:w-[145px] lg:w-[132px] xl:w-[178px] 2xl:w-[236px] flex items-center opacity-90 sm:opacity-95 scale-x-[-1] [mask-image:linear-gradient(to_right,black_72%,transparent_100%)]"
          aria-hidden="true"
        >
          <NavbarMalWelOrnament side="right" className="h-20 w-[232px] shrink-0" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-12 sm:px-24 lg:px-24 xl:px-20 2xl:px-8 h-20 flex items-center justify-between gap-3">
          {/* Brand Logo (auto-switches light/dark) */}
          <Link
            href="/#home"
            className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D91E2A] rounded-xl"
            aria-label="The Apple Place Home"
          >
            <ThemeLogo size="sm" />
          </Link>

          {/* Desktop Links */}
          <nav
            className="hidden lg:flex items-center gap-6 text-sm font-medium"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[#0B0B0F]/80 hover:text-[#D91E2A] dark:text-white/80 dark:hover:text-[#F5B82E] transition-colors whitespace-nowrap"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Controls: Search + Theme Toggle + Admin + Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-3">
            {showSearch && (
              <form
                onSubmit={handleSearchSubmit}
                className="hidden md:flex items-center relative w-52 xl:w-64"
              >
                <Search className="w-4 h-4 absolute left-3.5 text-[#5B5852] dark:text-zinc-400 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange?.(e.target.value)}
                  placeholder="Search iPhone model..."
                  aria-label="Search iPhone catalog"
                  className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm rounded-full bg-[#FBF7EE] dark:bg-[#141419] border border-[#FDEBD0] dark:border-white/15 text-[#0B0B0F] dark:text-white placeholder:text-[#5B5852]/70 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#D91E2A]/40 transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange?.("")}
                    aria-label="Clear search"
                    className="absolute right-2.5 text-[#5B5852] hover:text-[#D91E2A] dark:text-zinc-400"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </form>
            )}

            {/* Light / Dark Mode Switch */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Switch to Light Mode"
                  : "Switch to Dark Mode"
              }
              title={
                theme === "dark"
                  ? "Switch to Light Mode"
                  : "Switch to Dark Mode"
              }
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-[#FDEBD0] dark:border-white/15 bg-[#FBF7EE] dark:bg-[#141419] text-[#0B0B0F] dark:text-white hover:border-[#D91E2A]/50 dark:hover:border-[#F5B82E]/50 transition-all text-xs font-semibold cursor-pointer"
            >
              {mounted && theme === "dark" ? (
                <>
                  <Sun className="w-4 h-4 text-[#F5B82E]" />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-[#D91E2A]" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#FDEBD0] dark:border-white/15 bg-[#FBF7EE] dark:bg-[#141419] text-[#0B0B0F] dark:text-white"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-out Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 w-80 max-w-[85vw] h-full bg-white dark:bg-[#0B0B0F] border-l border-[#FDEBD0] dark:border-white/10 p-6 flex flex-col justify-between shadow-2xl overflow-y-auto">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <ThemeLogo size="sm" />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close mobile menu"
                  className="w-9 h-9 rounded-full flex items-center justify-center border border-[#FDEBD0] dark:border-white/15 text-[#0B0B0F] dark:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {showSearch && (
                <form onSubmit={handleSearchSubmit} className="relative">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5B5852] dark:text-zinc-400" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => onSearchChange?.(e.target.value)}
                    placeholder="Search iPhone model..."
                    className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl bg-[#FBF7EE] dark:bg-[#141419] border border-[#FDEBD0] dark:border-white/15 text-[#0B0B0F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D91E2A]/40"
                  />
                </form>
              )}

              <nav className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-4 py-3 rounded-xl text-base font-medium text-[#0B0B0F] dark:text-white hover:bg-[#FBF7EE] dark:hover:bg-[#141419] hover:text-[#D91E2A] dark:hover:text-[#F5B82E] transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="space-y-3 pt-6 border-t border-[#FDEBD0] dark:border-white/10">
              <a
                href={buildWhatsAppGeneralUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl tap-gradient-bg text-white font-semibold text-sm shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp {STORE_INFO.phoneDisplay}
              </a>
              <p className="text-center text-xs text-[#5B5852] dark:text-zinc-400">
                {STORE_INFO.website}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
