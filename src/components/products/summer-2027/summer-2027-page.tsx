import { useState, useRef } from "react";
import { HeroSection } from "./hero-section";
import { OverviewSection } from "./overview-section";
import { CatalogSection } from "./catalog-section";
import { ProductDetailModal } from "./product-detail-modal";
import { FabricsSection } from "./fabrics-section";
import { ManufacturingSection } from "./manufacturing-section";
import { MarketsSection } from "./markets-section";
import { InquirySection } from "./inquiry-section";
import type { Summer2027Product } from "@/data/summer-2027-collection";

export function Summer2027CollectionPage() {
  const [activeModalProduct, setActiveModalProduct] = useState<Summer2027Product | null>(null);
  const [rfqTargetProduct, setRfqTargetProduct] = useState<Summer2027Product | null>(null);
  const [catalogGender, setCatalogGender] = useState<"women" | "kids" | "all">("all");
  const [catalogType, setCatalogType] = useState<string | undefined>(undefined);

  const catalogRef = useRef<HTMLDivElement>(null);
  const inquiryRef = useRef<HTMLDivElement>(null);

  const scrollToCatalog = () => {
    const el = document.getElementById("catalog-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToInquiry = () => {
    const el = document.getElementById("inquiry-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSelectGenderFromOverview = (gender: "women" | "kids", subcategory?: string) => {
    setCatalogGender(gender);
    setCatalogType(subcategory);
    scrollToCatalog();
  };

  const handleRequestQuote = (product: Summer2027Product) => {
    setRfqTargetProduct(product);
    scrollToInquiry();
  };

  return (
    <div className="min-h-screen bg-white dark:bg-stone-950 text-stone-900 dark:text-stone-100 flex flex-col selection:bg-amber-500 selection:text-stone-950">
      {/* Section A: Hero */}
      <HeroSection
        onExploreClick={scrollToCatalog}
        onRequestQuoteClick={scrollToInquiry}
      />

      {/* Section B: Collection Overview */}
      <OverviewSection onSelectGender={handleSelectGenderFromOverview} />

      {/* Section C: Master Interactive Product Catalog */}
      <div ref={catalogRef}>
        <CatalogSection
          onSelectProduct={(p) => setActiveModalProduct(p)}
          onRequestQuote={handleRequestQuote}
          preselectedGender={catalogGender}
          preselectedType={catalogType}
        />
      </div>

      {/* Section D: Product Details Modal / Drawer */}
      <ProductDetailModal
        product={activeModalProduct}
        isOpen={Boolean(activeModalProduct)}
        onClose={() => setActiveModalProduct(null)}
        onRequestQuote={handleRequestQuote}
      />

      {/* Section E: Fabrics & Materials */}
      <FabricsSection />

      {/* Section F: Manufacturing & Production (10 Steps) */}
      <ManufacturingSection />

      {/* Section G: Target Markets & Distribution */}
      <MarketsSection />

      {/* Section H: Commercial Inquiry / Request for Quotation */}
      <div ref={inquiryRef}>
        <InquirySection
          prefilledProduct={rfqTargetProduct}
          onClearPrefilled={() => setRfqTargetProduct(null)}
        />
      </div>
    </div>
  );
}
