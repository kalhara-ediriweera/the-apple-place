"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BatteryCharging,
  Menu,
  MessageCircle,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { useInventory } from "@/components/InventoryProvider";
import {
  NavbarKandyanTrim,
  NavbarMalWelOrnament,
} from "@/components/KandyanMotifs";
import { ThemeLogo } from "@/components/ThemeLogo";
import { useTheme } from "@/components/ThemeProvider";
import { STORE_INFO } from "@/lib/constants";
import {
  buildWhatsAppGeneralUrl,
  formatLkr,
  getEffectivePrice,
  matchesSearchQuery,
} from "@/lib/format";
import { Product } from "@/types/product";

interface NavbarProps {
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
  onSelectProduct?: (product: Product) => void;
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
  onSelectProduct,
  showSearch = true,
}: NavbarProps) {
  const { theme, toggleTheme, mounted } = useTheme();
  const { products } = useInventory();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  const trimmedQuery = searchQuery.trim();

  const suggestions = useMemo(() => {
    if (!trimmedQuery) return [];
    return products
      .filter((item) => matchesSearchQuery(item, trimmedQuery))
      .slice(0, 6);
  }, [products, trimmedQuery]);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (
        searchBoxRef.current &&
        !searchBoxRef.current.contains(e.target as Node)
      ) {
        setSuggestionsOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  const scrollToCatalog = () => {
    const el = document.getElementById("iphones");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSelectSuggestion = (product: Product) => {
    setSuggestionsOpen(false);
    setActiveIndex(-1);
    setMobileMenuOpen(false);
    if (onSelectProduct) {
      onSelectProduct(product);
    } else {
      onSearchChange?.(product.modelName);
      scrollToCatalog();
    }
  };

  const handleInputChange = (val: string) => {
    onSearchChange?.(val);
    setActiveIndex(-1);
    setSuggestionsOpen(val.trim().length > 0);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeIndex >= 0 && suggestions[activeIndex]) {
      handleSelectSuggestion(suggestions[activeIndex]);
      return;
    }
    setSuggestionsOpen(false);
    setMobileMenuOpen(false);
    scrollToCatalog();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!suggestionsOpen || suggestions.length === 0) {
      if (e.key === "Escape") setSuggestionsOpen(false);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        prev <= 0 ? suggestions.length - 1 : prev - 1
      );
    } else if (e.key === "Escape") {
      setSuggestionsOpen(false);
      setActiveIndex(-1);
    }
  };

  const renderSuggestionItem = (product: Product, index: number) => {
    const effective = getEffectivePrice(product);
    const isActive = index === activeIndex;
    const isAccessory = product.series === "Accessories";

    return (
      <button
        key={product.id}
        type="button"
        onMouseEnter={() => setActiveIndex(index)}
        onClick={() => handleSelectSuggestion(product)}
        className={`w-full text-left px-3.5 py-2.5 flex items-center gap-3 transition-colors cursor-pointer ${
          isActive
            ? "bg-[#FBF7EE] dark:bg-white/10"
            : "hover:bg-[#FBF7EE]/80 dark:hover:bg-white/[0.06]"
        }`}
      >
        <div className="w-11 h-11 rounded-xl bg-[#F7F4EC] dark:bg-[#1A1A22] border border-[#FDEBD0] dark:border-white/10 p-1 shrink-0 overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.modelName}
            className="w-full h-full object-contain"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="text-sm font-bold text-[#0B0B0F] dark:text-white truncate">
              {product.modelName}
            </p>
            <span
              className={`shrink-0 px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                product.condition === "Brand New"
                  ? "tap-gradient-bg text-white"
                  : "bg-[#0B0B0F] text-white dark:bg-white dark:text-[#0B0B0F]"
              }`}
            >
              {product.condition}
            </span>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-[#5B5852] dark:text-zinc-400 mt-0.5">
            {product.storage !== "N/A" && (
              <span className="font-semibold text-[#0B0B0F]/80 dark:text-zinc-200">
                {product.storage}
              </span>
            )}
            <span className="inline-flex items-center gap-1 truncate">
              <span
                className="w-2.5 h-2.5 rounded-full border border-black/15 shrink-0"
                style={{ backgroundColor: product.colorHex }}
              />
              {product.colorName}
            </span>
            {!isAccessory && (
              <span className="inline-flex items-center gap-0.5 text-emerald-600 dark:text-emerald-400 font-semibold shrink-0">
                <BatteryCharging className="w-3 h-3" />
                {product.batteryHealth}%
              </span>
            )}
          </div>
        </div>

        <div className="text-right shrink-0">
          <p className="text-xs sm:text-sm font-extrabold text-[#0B0B0F] dark:text-white">
            {formatLkr(effective)}
          </p>
          <p
            className={`text-[10px] font-semibold ${
              product.stockStatus === "In Stock"
                ? "text-emerald-600 dark:text-emerald-400"
                : product.stockStatus === "Limited Stock"
                ? "text-amber-600 dark:text-amber-400"
                : "text-rose-600 dark:text-rose-400"
            }`}
          >
            {product.stockStatus}
          </p>
        </div>
      </button>
    );
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-gradient-to-r from-[#FBF7EE]/95 via-white/95 to-[#FBF7EE]/95 dark:from-[#161214]/95 dark:via-[#0B0B0F]/95 dark:to-[#161214]/95 transition-colors duration-300 shadow-xs">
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

          {/* Right Controls: Live Search + Theme Toggle + Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-3">
            {showSearch && (
              <div ref={searchBoxRef} className="hidden md:block relative">
                <form
                  onSubmit={handleSearchSubmit}
                  className="flex items-center relative w-56 xl:w-68"
                >
                  <Search className="w-4 h-4 absolute left-3.5 text-[#5B5852] dark:text-zinc-400 pointer-events-none" />
                  <input
                    type="search"
                    role="combobox"
                    value={searchQuery}
                    onFocus={() => {
                      if (trimmedQuery.length > 0) setSuggestionsOpen(true);
                    }}
                    onChange={(e) => handleInputChange(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Search iPhone model..."
                    aria-label="Search iPhone catalog"
                    aria-expanded={suggestionsOpen && trimmedQuery.length > 0}
                    aria-controls="navbar-search-suggestions"
                    autoComplete="off"
                    className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm rounded-full bg-[#FBF7EE] dark:bg-[#141419] border border-[#FDEBD0] dark:border-white/15 text-[#0B0B0F] dark:text-white placeholder:text-[#5B5852]/70 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#D91E2A]/40 transition-all"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        onSearchChange?.("");
                        setSuggestionsOpen(false);
                        setActiveIndex(-1);
                      }}
                      aria-label="Clear search"
                      className="absolute right-2.5 text-[#5B5852] hover:text-[#D91E2A] dark:text-zinc-400 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </form>

                {/* Live Autocomplete Item Suggestions Dropdown */}
                {suggestionsOpen && trimmedQuery.length > 0 && (
                  <div
                    id="navbar-search-suggestions"
                    className="absolute right-0 top-[calc(100%+10px)] w-[360px] xl:w-[410px] rounded-2xl bg-white dark:bg-[#141419] border border-[#FDEBD0] dark:border-[#F5B82E]/25 shadow-2xl overflow-hidden z-50"
                    role="listbox"
                    aria-label="Search suggestions"
                  >
                    <div className="px-3.5 py-2 bg-[#FBF7EE] dark:bg-white/[0.04] border-b border-[#FDEBD0] dark:border-white/10 flex items-center justify-between text-[11px]">
                      <span className="font-bold uppercase tracking-wider text-[#5B5852] dark:text-zinc-400">
                        {suggestions.length > 0
                          ? `Suggestions (${suggestions.length})`
                          : "No Direct Match"}
                      </span>
                      {suggestions.length > 0 && (
                        <button
                          type="button"
                          onClick={() => {
                            setSuggestionsOpen(false);
                            scrollToCatalog();
                          }}
                          className="font-bold text-[#D91E2A] dark:text-[#F5B82E] hover:underline cursor-pointer"
                        >
                          View in catalog ↓
                        </button>
                      )}
                    </div>

                    {suggestions.length > 0 ? (
                      <div className="divide-y divide-[#FDEBD0]/60 dark:divide-white/10 max-h-80 overflow-y-auto">
                        {suggestions.map((item, idx) =>
                          renderSuggestionItem(item, idx)
                        )}
                      </div>
                    ) : (
                      <div className="p-4 text-center space-y-2.5">
                        <p className="text-xs text-[#5B5852] dark:text-zinc-400">
                          No current listing matches{" "}
                          <strong className="text-[#0B0B0F] dark:text-white">
                            &ldquo;{trimmedQuery}&rdquo;
                          </strong>
                        </p>
                        <a
                          href={buildWhatsAppGeneralUrl(
                            `Hello The Apple Place! Do you currently have ${trimmedQuery} available?`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full tap-gradient-bg text-white text-xs font-bold shadow-sm"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>Inquire &ldquo;{trimmedQuery}&rdquo; on WhatsApp</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    )}
                  </div>
                )}
              </div>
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
                <div className="space-y-2">
                  <form onSubmit={handleSearchSubmit} className="relative">
                    <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5B5852] dark:text-zinc-400" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => handleInputChange(e.target.value)}
                      placeholder="Search iPhone model..."
                      className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl bg-[#FBF7EE] dark:bg-[#141419] border border-[#FDEBD0] dark:border-white/15 text-[#0B0B0F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D91E2A]/40"
                    />
                  </form>

                  {trimmedQuery.length > 0 && (
                    <div className="rounded-xl bg-[#FBF7EE] dark:bg-[#141419] border border-[#FDEBD0] dark:border-white/15 overflow-hidden divide-y divide-[#FDEBD0]/60 dark:divide-white/10 max-h-60 overflow-y-auto">
                      {suggestions.length > 0 ? (
                        suggestions.map((item, idx) =>
                          renderSuggestionItem(item, idx)
                        )
                      ) : (
                        <div className="p-3 text-center space-y-2">
                          <p className="text-xs text-[#5B5852] dark:text-zinc-400">
                            No listing matches &ldquo;{trimmedQuery}&rdquo;
                          </p>
                          <a
                            href={buildWhatsAppGeneralUrl(
                              `Hello The Apple Place! Do you currently have ${trimmedQuery} available?`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full tap-gradient-bg text-white text-xs font-bold"
                          >
                            <MessageCircle className="w-3 h-3" />
                            <span>Inquire on WhatsApp</span>
                          </a>
                        </div>
                      )}
                    </div>
                  )}
                </div>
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
