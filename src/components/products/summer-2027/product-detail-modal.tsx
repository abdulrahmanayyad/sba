import { useState } from "react";
import { X, Send, Eye, ShieldAlert, CheckCircle2, Layers, Tag, Package, Clock, Info } from "lucide-react";
import { useLanguage } from "@/i18n/language-context";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import type { Summer2027Product } from "@/data/summer-2027-collection";

interface ProductDetailModalProps {
  product: Summer2027Product | null;
  isOpen: boolean;
  onClose: () => void;
  onRequestQuote: (product: Summer2027Product) => void;
}

export function ProductDetailModal({
  product,
  isOpen,
  onClose,
  onRequestQuote,
}: ProductDetailModalProps) {
  const { language } = useLanguage();
  const ar = language === "AR";
  const [activeImageTab, setActiveImageTab] = useState<"concept" | "photo">("concept");

  if (!product) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl p-0 overflow-hidden bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-3xl shadow-2xl">
        <DialogHeader className="sr-only">
          <DialogTitle>{ar ? product.nameAr : product.nameEn}</DialogTitle>
          <DialogDescription>
            {ar ? `تفاصيل الموديل ${product.sku}` : `Specifications for SKU ${product.sku}`}
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 max-h-[85vh] overflow-y-auto">
          {/* Left Column: Image & Visual Concept */}
          <div className="bg-stone-100 dark:bg-stone-950/80 p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-stone-200 dark:border-stone-800 relative">
            {/* Top Badge: SKU & Concept Notice */}
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 rounded-lg bg-stone-900 text-amber-300 font-mono text-xs font-bold shadow-sm">
                {product.sku}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/60 border border-amber-300/50 text-amber-800 dark:text-amber-300 text-[11px] font-semibold">
                {ar ? "تصور بصري معتمد" : "Official Concept Design"}
              </span>
            </div>

            {/* Main Visual Display */}
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 shadow-inner flex items-center justify-center p-2 mb-4">
              <img
                src={activeImageTab === "concept" || !product.secondaryImage ? product.image : product.secondaryImage}
                alt={ar ? product.nameAr : product.nameEn}
                className="w-full h-full object-contain transition-all duration-300"
                loading="lazy"
              />

              {/* Watermark Notice */}
              <div className="absolute bottom-2 inset-x-2 py-1 px-2.5 rounded-md bg-stone-900/75 backdrop-blur-md text-[10px] text-stone-200 text-center">
                {ar ? product.conceptDisclaimerAr : product.conceptDisclaimerEn}
              </div>
            </div>

            {/* Toggle between Concept and Catalog Reference (if secondary exists) */}
            {product.secondaryImage && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveImageTab("concept")}
                  className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    activeImageTab === "concept"
                      ? "bg-amber-500 text-stone-950 font-bold shadow-sm"
                      : "bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-300"
                  }`}
                >
                  {ar ? "المخطط الرقمي للموديل" : "Digital Concept"}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveImageTab("photo")}
                  className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    activeImageTab === "photo"
                      ? "bg-amber-500 text-stone-950 font-bold shadow-sm"
                      : "bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-300"
                  }`}
                >
                  {ar ? "صورة أرشيفية ممثلة" : "Catalogue Reference"}
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Full Specifications & Actions */}
          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              {/* Category & Type Pills */}
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-2.5 py-0.5 rounded-md bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 text-xs font-medium">
                  {ar ? product.categoryAr : product.categoryEn}
                </span>
                <span className="px-2.5 py-0.5 rounded-md bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 text-xs font-semibold">
                  {ar ? product.typeAr : product.typeEn}
                </span>
                <span className="px-2.5 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 text-xs font-semibold">
                  {ar ? product.plannedQuantityLabelAr : product.plannedQuantityLabelEn}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-stone-900 dark:text-white mb-2 leading-tight">
                {ar ? product.nameAr : product.nameEn}
              </h3>

              {/* Description */}
              <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed mb-6">
                {ar ? product.descriptionAr : product.descriptionEn}
              </p>

              {/* Technical Specifications Grid */}
              <div className="space-y-3 p-4 rounded-2xl bg-stone-50 dark:bg-stone-800/60 border border-stone-200/80 dark:border-stone-700/60 mb-6 text-xs sm:text-sm">
                <div className="flex items-center justify-between pb-2.5 border-b border-stone-200 dark:border-stone-700/60">
                  <span className="text-stone-500 dark:text-stone-400 font-medium flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-amber-500" />
                    {ar ? "نوع الخامة الأساسية:" : "Primary Fabric:"}
                  </span>
                  <span className="font-semibold text-stone-900 dark:text-white text-right">
                    {ar ? product.fabricAr : product.fabricEn}
                  </span>
                </div>

                <div className="flex items-center justify-between pb-2.5 border-b border-stone-200 dark:border-stone-700/60">
                  <span className="text-stone-500 dark:text-stone-400 font-medium flex items-center gap-1.5">
                    <Tag className="w-4 h-4 text-amber-500" />
                    {ar ? "معدل استهلاك القماش التقديري:" : "Est. Fabric Consumption:"}
                  </span>
                  <span className="font-semibold text-stone-900 dark:text-white font-mono">
                    {product.consumption}
                  </span>
                </div>

                <div className="flex items-center justify-between pb-2.5 border-b border-stone-200 dark:border-stone-700/60">
                  <span className="text-stone-500 dark:text-stone-400 font-medium flex items-center gap-1.5">
                    <Package className="w-4 h-4 text-amber-500" />
                    {ar ? "الإكسسوارات والمستلزمات:" : "Trims & Accessories:"}
                  </span>
                  <span className="font-semibold text-stone-900 dark:text-white text-right">
                    {ar ? product.accessoriesAr : product.accessoriesEn}
                  </span>
                </div>

                <div className="flex items-center justify-between pb-2.5 border-b border-stone-200 dark:border-stone-700/60">
                  <span className="text-stone-500 dark:text-stone-400 font-medium flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-amber-500" />
                    {ar ? "معدل الإنتاج اليومي للخط:" : "Daily Production Pace:"}
                  </span>
                  <span className="font-semibold text-stone-900 dark:text-white">
                    {ar ? product.dailyRateAr : product.dailyRateEn}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-stone-500 dark:text-stone-400 font-medium flex items-center gap-1.5">
                    <Info className="w-4 h-4 text-amber-500" />
                    {ar ? "المقاسات والألوان:" : "Sizes & Colorways:"}
                  </span>
                  <span className="font-medium text-amber-700 dark:text-amber-400 text-xs">
                    {ar ? "تُحدد وتُعتمد عند مراجعة العينة" : "Finalized upon sample approval"}
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestQuote(product);
                }}
                className="w-full py-3.5 px-6 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-sm sm:text-base transition-colors flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{ar ? `طلب تسعير جملة للموديل (${product.sku})` : `Request Quote for ${product.sku}`}</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 px-4 rounded-xl bg-transparent hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-600 dark:text-stone-400 text-xs font-semibold transition-colors cursor-pointer"
              >
                {ar ? "إغلاق النافذة" : "Close Details"}
              </button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
