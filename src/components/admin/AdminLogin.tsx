"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Eye, EyeOff, Lock, Moon, Sun } from "lucide-react";
import { ThemeLogo } from "@/components/ThemeLogo";
import { useTheme } from "@/components/ThemeProvider";

interface AdminLoginProps {
  onSuccess: (session: { email: string; name: string; token: string }) => void;
}

export function AdminLogin({ onSuccess }: AdminLoginProps) {
  const { theme, toggleTheme, mounted } = useTheme();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = (await res.json()) as {
        authenticated: boolean;
        error?: string;
        token?: string;
        admin?: { email: string; name: string };
      };

      if (!res.ok || !data.authenticated || !data.admin || !data.token) {
        setError(data.error || "Authentication failed.");
        return;
      }

      onSuccess({
        email: data.admin.email,
        name: data.admin.name,
        token: data.token,
      });
    } catch {
      // Offline / static fallback validation matching API credentials
      if (
        email.trim().toLowerCase() === "admin@theappleplace.lk" &&
        password === "admin123"
      ) {
        onSuccess({
          email: "admin@theappleplace.lk",
          name: "Store Manager",
          token: "tap-local-session",
        });
      } else {
        setError("Invalid email or password.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemo = () => {
    setEmail("admin@theappleplace.lk");
    setPassword("admin123");
    setError("");
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-white via-[#FBF7EE] to-white dark:from-[#0B0B0F] dark:via-[#121218] dark:to-[#0B0B0F] transition-colors duration-300">
      {/* Top Bar */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B0B0F]/80 dark:text-white/80 hover:text-[#D91E2A] dark:hover:text-[#F5B82E] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Storefront</span>
        </Link>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle Light/Dark theme"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#FDEBD0] dark:border-white/15 bg-white dark:bg-[#141419] text-xs font-semibold text-[#0B0B0F] dark:text-white cursor-pointer"
        >
          {mounted && theme === "dark" ? (
            <>
              <Sun className="w-4 h-4 text-[#F5B82E]" />
              <span>Light Mode</span>
            </>
          ) : (
            <>
              <Moon className="w-4 h-4 text-[#D91E2A]" />
              <span>Dark Mode</span>
            </>
          )}
        </button>
      </div>

      {/* Centered Login Card */}
      <div className="flex-1 flex items-center justify-center p-4 pb-16">
        <div className="w-full max-w-md rounded-3xl p-7 sm:p-9 bg-white dark:bg-[#141419] border border-[#FDEBD0] dark:border-[#F5B82E]/25 tap-luxury-shadow space-y-6">
          <div className="text-center space-y-3">
            <div className="flex justify-center">
              <ThemeLogo size="lg" />
            </div>
            <div className="space-y-1">
              <h1 className="text-2xl font-bold text-[#0B0B0F] dark:text-white">
                Inventory Admin Portal
              </h1>
              <p className="text-xs sm:text-sm text-[#5B5852] dark:text-zinc-400">
                Sign in to manage iPhones, pricing, battery health, and stock
                availability.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="admin-email"
                className="block text-xs font-bold uppercase tracking-wider text-[#5B5852] dark:text-zinc-400"
              >
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@theappleplace.lk"
                className="w-full px-4 py-3 rounded-xl bg-[#FBF7EE] dark:bg-[#0B0B0F] border border-[#FDEBD0] dark:border-white/15 text-sm text-[#0B0B0F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D91E2A]/40"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="admin-password"
                className="block text-xs font-bold uppercase tracking-wider text-[#5B5852] dark:text-zinc-400"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-4 pr-11 py-3 rounded-xl bg-[#FBF7EE] dark:bg-[#0B0B0F] border border-[#FDEBD0] dark:border-white/15 text-sm text-[#0B0B0F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D91E2A]/40"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5B5852] dark:text-zinc-400 hover:text-[#0B0B0F] dark:hover:text-white cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs font-medium text-rose-600 dark:text-rose-300">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl tap-gradient-bg tap-gradient-bg-hover text-white font-bold text-sm shadow-lg shadow-[#D91E2A]/25 transition-all disabled:opacity-60 cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              <span>{submitting ? "Signing In..." : "Sign In to Dashboard"}</span>
            </button>
          </form>

          {/* Subtle Demo Login Hint */}
          <div className="rounded-2xl p-3.5 bg-[#FBF7EE] dark:bg-white/[0.04] border border-[#FDEBD0] dark:border-white/10 flex items-center justify-between gap-3">
            <div className="text-xs text-[#5B5852] dark:text-zinc-400 leading-snug">
              <p className="font-semibold text-[#0B0B0F] dark:text-white">
                Demo Access
              </p>
              <p className="mt-0.5 font-mono text-[11px]">
                admin@theappleplace.lk / admin123
              </p>
            </div>
            <button
              type="button"
              onClick={fillDemo}
              className="shrink-0 px-3 py-1.5 rounded-lg bg-white dark:bg-[#0B0B0F] border border-[#FDEBD0] dark:border-white/15 text-xs font-bold text-[#D91E2A] dark:text-[#F5B82E] hover:border-[#D91E2A] transition-colors cursor-pointer"
            >
              Auto-Fill
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
