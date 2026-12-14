"use client";

import React, { useState } from "react";
import { CatalogSection } from "@/components/CatalogSection";
import { ContactAndFooter } from "@/components/ContactAndFooter";
import { ExchangeEstimator } from "@/components/ExchangeEstimator";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { PackagingShowcase } from "@/components/PackagingShowcase";
import { ProductDetailModal } from "@/components/ProductDetailModal";
import { Product } from "@/types/product";

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectProduct={setSelectedProduct}
        showSearch
      />
      <main className="flex-1">
        <HeroSection />
        <CatalogSection
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSelectProduct={setSelectedProduct}
        />
        <ExchangeEstimator />
        <PackagingShowcase />
      </main>
      <ContactAndFooter />
      <FloatingWhatsApp />

      <ProductDetailModal
        key={selectedProduct?.id ?? "closed"}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
