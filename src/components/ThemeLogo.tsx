"use client";

import React from "react";
import { useTheme } from "@/components/ThemeProvider";

interface ThemeLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  framed?: boolean;
}

const SIZE_CLASSES = {
  sm: "h-10 w-auto",
  md: "h-14 w-auto",
  lg: "h-24 w-auto",
};

export function ThemeLogo({
  className = "",
  size = "sm",
  framed = true,
}: ThemeLogoProps) {
  const { theme } = useTheme();
  const src =
    theme === "dark" ? "/images/logo-dark.png" : "/images/logo-light.png";

  return (
    <span
      className={`inline-flex items-center justify-center overflow-hidden transition-colors duration-300 ${
        framed
          ? "rounded-xl bg-white dark:bg-[#0c0b10] px-2.5 py-1 border border-[#FDEBD0] dark:border-[#F5B82E]/25 shadow-xs"
          : ""
      } ${className}`}
    >
      <img
        src={src}
        alt="The Apple Place — Your Trusted iPhone Destination"
        className={`${SIZE_CLASSES[size]} object-contain select-none transition-opacity duration-200`}
      />
    </span>
  );
}
