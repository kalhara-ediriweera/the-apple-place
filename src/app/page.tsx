"use client";

import React, { useState } from "react";
import { CatalogSection } from "@/components/CatalogSection";
import { ContactAndFooter } from "@/components/ContactAndFooter";
import { ExchangeEstimator } from "@/components/ExchangeEstimator";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { PackagingShowcase } from "@/components/PackagingShowcase";

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        showSearch
      />
      <main className="flex-1">
        <HeroSection />
        <CatalogSection
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
        <ExchangeEstimator />
        <PackagingShowcase />
      </main>
      <ContactAndFooter />
      <FloatingWhatsApp />
    </div>
  );
}
