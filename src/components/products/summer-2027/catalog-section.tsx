import { useState, useMemo, useEffect } from "react";
import { Search, Filter, SlidersHorizontal, Sparkles, Layers, ArrowRight, Eye, RefreshCw, X, Send } from "lucide-react";
import { useLanguage } from "@/i18n/language-context";
import { summer2027Products, type Summer2027Product } from "@/data/summer-2027-collection";

interface CatalogSectionProps {
  onSelectProduct: (product: Summer2027Product) => void;
  onRequestQuote: (product: Summer2027Product) => void;
  preselectedGender?: "women" | "kids" | "all";
  preselectedType?: string;
}

export function CatalogSection({
  onSelectProduct,
  onRequestQuote,
  preselectedGender = "all",
  preselectedType,
}: CatalogSectionProps) {
  const { language } = useLanguage();
  const ar = language === "AR";

  // Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGender, setSelectedGender] = useState<"all" | "women" | "kids">(preselectedGender);
  const [selectedType, setSelectedType] = useState<string>(preselectedType || "all");
  const [selectedFabric, setSelectedFabric] = useState<string>("all");
  const [sortOrder, setSortOrder] = useState<"sku_asc" | "sku_desc" | "name_asc">("sku_asc");
  const [visibleCount, setVisibleCount] = useState<number>(24);

  // Sync external preselection
  useEffect(() => {
    if (preselectedGender) {
      setSelectedGender(preselectedGender);
    }
    if (preselectedType) {
      setSelectedType(preselectedType);
    }
  }, [preselectedGender, preselectedType]);

  // Extract available unique types based on gender
  const availableTypes = useMemo(() => {
    const list = summer2027Products.filter((p) => {
      if (selectedGender === "all") return true;
      return p.gender === selectedGender;
    });
    const unique = Array.from(new Set(list.map((p) => p.typeAr)));
    return unique.sort();
  }, [selectedGender]);

  // Extract available unique fabrics
  const availableFabrics = useMemo(() => {
    const list = summer2027Products.filter((p) => {
      if (selectedGender === "all") return true;
      return p.gender === selectedGender;
    });
    const unique = Array.from(new Set(list.map((p) => p.fabricAr)));
    return unique.sort();
  }, [selectedGender]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return summer2027Products
      .filter((p) => {
        // Gender filter
        if (selectedGender !== "all" && p.gender !== selectedGender) {
          return false;
        }

        // Type filter
        if (selectedType !== "all" && p.typeAr !== selectedType) {
          return false;
        }

        // Fabric filter
        if (selectedFabric !== "all" && p.fabricAr !== selectedFabric) {
          return false;
        }

        // Search Query (SKU, Arabic Name, English Name, Fabric, Tags)
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matchSku = p.sku.toLowerCase().includes(q);
          const matchName = (p.nameAr + " " + p.nameEn).toLowerCase().includes(q);
          const matchFabric = (p.fabricAr + " " + p.fabricEn).toLowerCase().includes(q);
          const matchType = (p.typeAr + " " + p.typeEn).toLowerCase().includes(q);
          if (!matchSku && !matchName && !matchFabric && !matchType) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        if (sortOrder === "sku_desc") {
          return b.sku.localeCompare(a.sku);
        }
        if (sortOrder === "name_asc") {
          return ar ? a.nameAr.localeCompare(b.nameAr) : a.nameEn.localeCompare(b.nameEn);
        }
        return a.sku.localeCompare(b.sku);
      });
  }, [selectedGender, selectedType, selectedFabric, searchQuery, sortOrder, ar]);

  const displayedProducts = useMemo(() => {
    return filteredProducts.slice(0, visibleCount);
  }, [filteredProducts, visibleCount]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedGender("all");
    setSelectedType("all");
    setSelectedFabric("all");
    setSortOrder("sku_asc");
    setVisibleCount(24);
  };

  return (
    <section id="catalog-section" className="py-16 md:py-24 bg-white dark:bg-stone-950">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>{ar ? "سجل الموديلات التخطيطي الكامل" : "Comprehensive Master Catalogue"}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 dark:text-white mb-2">
            {ar ? "كتالوج موديلات صيف 2027 (100 تصميم)" : "Summer 2027 Product Catalogue"}
          </h2>
          <p className="text-stone-600 dark:text-stone-300 text-sm sm:text-base">
            {ar
              ? "استعرض جميع الموديلات المائة المعتمدة في دراسة السوق، مقسمة بين التشكيلة النسائية المنزلية وتشكيلة الأطفال، مع خيارات البحث والفرز التفاعلي."
              : "Explore all 100 validated styles planned for bulk manufacturing, with live instant filtering across categories, fabrics, and targeted demographics."}
          </p>
        </div>

        {/* Filter Bar Controls */}
        <div className="bg-stone-50 dark:bg-stone-900/90 border border-stone-200 dark:border-stone-800 p-4 sm:p-6 rounded-3xl shadow-sm mb-8 space-y-4">
          {/* Top Row: Gender Tabs & Search Bar */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            {/* Gender Pills */}
            <div className="flex items-center p-1 bg-stone-200/80 dark:bg-stone-800 rounded-2xl">
              <button
                type="button"
                onClick={() => {
                  setSelectedGender("all");
                  setSelectedType("all");
                }}
                className={`py-2 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  selectedGender === "all"
                    ? "bg-white dark:bg-stone-900 text-stone-900 dark:text-white shadow-sm"
                    : "text-stone-600 dark:text-stone-400 hover:text-stone-900"
                }`}
              >
                {ar ? "الكل (100 موديل)" : "All (100)"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedGender("women");
                  setSelectedType("all");
                }}
                className={`py-2 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  selectedGender === "women"
                    ? "bg-white dark:bg-stone-900 text-amber-600 dark:text-amber-400 shadow-sm"
                    : "text-stone-600 dark:text-stone-400 hover:text-stone-900"
                }`}
              >
                {ar ? "نسائي (50)" : "Women's (50)"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedGender("kids");
                  setSelectedType("all");
                }}
                className={`py-2 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  selectedGender === "kids"
                    ? "bg-white dark:bg-stone-900 text-sky-600 dark:text-sky-400 shadow-sm"
                    : "text-stone-600 dark:text-stone-400 hover:text-stone-900"
                }`}
              >
                {ar ? "أطفال ورضع (50)" : "Kids' (50)"}
              </button>
            </div>

            {/* Live Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 rtl:right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  ar
                    ? "ابحث بكود الموديل (W-001) أو الاسم أو الخامة..."
                    : "Search by SKU (W-001, K-015), name, or fabric..."
                }
                className="w-full py-2.5 pl-10 pr-9 rtl:pr-10 rtl:pl-9 rounded-2xl bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-700 text-xs sm:text-sm text-stone-900 dark:text-white placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 rtl:left-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Bottom Row: Detailed Dropdown Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-stone-200/60 dark:border-stone-800 text-xs sm:text-sm">
            {/* Filter by Product Type */}
            <div>
              <label className="block text-[11px] font-semibold text-stone-500 dark:text-stone-400 mb-1">
                {ar ? "نوع المنتج:" : "Product Type:"}
              </label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full py-2 px-3 rounded-xl bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-700 text-stone-800 dark:text-stone-200 font-medium focus:outline-none focus:ring-2 focus:ring-amber-500/30"
              >
                <option value="all">{ar ? "جميع الأنواع" : "All Product Types"}</option>
                {availableTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            {/* Filter by Fabric */}
            <div>
              <label className="block text-[11px] font-semibold text-stone-500 dark:text-stone-400 mb-1">
                {ar ? "نوع الخامة الأساسية:" : "Fabric Selection:"}
              </label>
              <select
                value={selectedFabric}
                onChange={(e) => setSelectedFabric(e.target.value)}
                className="w-full py-2 px-3 rounded-xl bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-700 text-stone-800 dark:text-stone-200 font-medium focus:outline-none focus:ring-2 focus:ring-amber-500/30"
              >
                <option value="all">{ar ? "جميع الخامات" : "All Fabrics"}</option>
                {availableFabrics.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </div>

            {/* Sorting */}
            <div>
              <label className="block text-[11px] font-semibold text-stone-500 dark:text-stone-400 mb-1">
                {ar ? "الترتيب حسب:" : "Sort Order:"}
              </label>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as any)}
                className="w-full py-2 px-3 rounded-xl bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-700 text-stone-800 dark:text-stone-200 font-medium focus:outline-none focus:ring-2 focus:ring-amber-500/30"
              >
                <option value="sku_asc">{ar ? "كود الموديل (تصاعدي W -> K)" : "SKU Code (Ascending)"}</option>
                <option value="sku_desc">{ar ? "كود الموديل (تنازلي K -> W)" : "SKU Code (Descending)"}</option>
                <option value="name_asc">{ar ? "اسم الموديل أبجدياً" : "Alphabetical by Name"}</option>
              </select>
            </div>
          </div>

          {/* Active Filter Indicators & Reset */}
          <div className="flex items-center justify-between pt-1 text-xs text-stone-500">
            <div>
              {ar ? "النتائج المطابقة:" : "Showing:"}{" "}
              <span className="font-bold text-stone-900 dark:text-white font-mono">
                {filteredProducts.length}
              </span>{" "}
              {ar ? "موديل من أصل 100" : "of 100 designs"}
            </div>
            {(selectedGender !== "all" || selectedType !== "all" || selectedFabric !== "all" || searchQuery) && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1 font-semibold cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                <span>{ar ? "إعادة ضبط الفلاتر" : "Reset Filters"}</span>
              </button>
            )}
          </div>
        </div>

        {/* Products Grid */}
        {displayedProducts.length === 0 ? (
          <div className="py-20 text-center rounded-3xl bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 p-8">
            <Search className="w-12 h-12 text-stone-400 mx-auto mb-3" />
            <h4 className="text-xl font-bold text-stone-900 dark:text-white mb-2">
              {ar ? "لا توجد موديلات مطابقة لخيارات البحث" : "No Matching Styles Found"}
            </h4>
            <p className="text-stone-500 text-sm max-w-md mx-auto mb-6">
              {ar
                ? "جرب تعديل كلمات البحث أو اختيار نوع خامة مختلف لاستعراض الموديلات."
                : "Try adjusting your search criteria or resetting filters to view more styles."}
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="py-2.5 px-6 rounded-xl bg-amber-500 text-stone-950 font-bold text-sm hover:bg-amber-400 transition-colors cursor-pointer"
            >
              {ar ? "عرض جميع الموديلات (100)" : "View All 100 Styles"}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
            {displayedProducts.map((p) => {
              const isWomen = p.gender === "women";
              return (
                <div
                  key={p.sku}
                  className="rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 overflow-hidden shadow-sm hover:shadow-xl hover:border-amber-400/50 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    {/* Card Media Preview */}
                    <div
                      onClick={() => onSelectProduct(p)}
                      className="relative aspect-[4/5] bg-stone-100 dark:bg-stone-950 overflow-hidden cursor-pointer p-2 flex items-center justify-center group-hover:bg-amber-50/20 transition-colors"
                    >
                      <img
                        src={p.image}
                        alt={ar ? p.nameAr : p.nameEn}
                        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />

                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 rtl:right-3 rtl:left-auto flex flex-col gap-1.5 items-start">
                        <span className="px-2.5 py-0.5 rounded-md bg-stone-950/80 backdrop-blur-md text-amber-300 font-mono text-xs font-bold tracking-tight shadow-sm">
                          {p.sku}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10px] font-bold tracking-tight shadow-sm ${
                            isWomen
                              ? "bg-rose-500 text-white"
                              : "bg-sky-500 text-white"
                          }`}
                        >
                          {ar ? (isWomen ? "حريمي" : "أطفال") : (isWomen ? "Women" : "Kids")}
                        </span>
                      </div>

                      {/* Planned Quantity Tag */}
                      <div className="absolute bottom-3 right-3 rtl:left-3 rtl:right-auto px-2 py-0.5 rounded-md bg-stone-900/80 backdrop-blur-md text-white text-[10px] font-semibold">
                        {p.plannedQuantityLabelAr}
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-4 sm:p-5">
                      <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400 mb-1.5 font-medium">
                        <span className="text-amber-700 dark:text-amber-400 font-semibold">
                          {ar ? p.typeAr : p.typeEn}
                        </span>
                        <span>{p.durationAr}</span>
                      </div>

                      <h4
                        onClick={() => onSelectProduct(p)}
                        className="text-base font-bold text-stone-900 dark:text-white mb-2 leading-snug line-clamp-1 hover:text-amber-600 dark:hover:text-amber-400 cursor-pointer"
                      >
                        {ar ? p.nameAr : p.nameEn}
                      </h4>

                      <div className="text-xs text-stone-600 dark:text-stone-300 mb-3 flex items-center gap-1.5">
                        <span className="text-stone-400 font-normal">{ar ? "الخامة:" : "Fabric:"}</span>
                        <span className="font-semibold line-clamp-1">{ar ? p.fabricAr : p.fabricEn}</span>
                      </div>

                      <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed line-clamp-2 mb-4">
                        {ar ? p.descriptionAr : p.descriptionEn}
                      </p>
                    </div>
                  </div>

                  {/* Card Bottom Actions */}
                  <div className="p-4 sm:p-5 pt-0 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(p)}
                      className="py-2.5 px-3 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{ar ? "التفاصيل" : "Details"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onRequestQuote(p)}
                      className="py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{ar ? "طلب تسعير" : "Quote"}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Load More Button */}
        {visibleCount < filteredProducts.length && (
          <div className="text-center pt-4">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => Math.min(prev + 24, filteredProducts.length))}
              className="py-3.5 px-8 rounded-2xl bg-stone-900 dark:bg-stone-800 hover:bg-stone-800 dark:hover:bg-stone-700 text-white font-bold text-sm transition-all duration-200 shadow-md cursor-pointer hover:border-amber-400/50 border border-transparent inline-flex items-center gap-2"
            >
              <span>
                {ar
                  ? `تحميل المزيد من الموديلات (${displayedProducts.length} من ${filteredProducts.length})`
                  : `Load More Designs (${displayedProducts.length} of ${filteredProducts.length})`}
              </span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
