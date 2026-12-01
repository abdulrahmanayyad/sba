import { Sparkles, Layers, CheckCircle2, Info } from "lucide-react";
import { useLanguage } from "@/i18n/language-context";
import { summer2027Fabrics, type FabricShowcase } from "@/data/summer-2027-collection";

interface FabricsSectionProps {
  onFilterByFabric?: (fabricName: string) => void;
}

export function FabricsSection({ onFilterByFabric }: FabricsSectionProps) {
  const { language } = useLanguage();
  const ar = language === "AR";

  return (
    <section className="py-16 md:py-24 bg-stone-100 dark:bg-stone-900/50 border-y border-stone-200 dark:border-stone-800">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>{ar ? "الخامات المعتمدة للمجموعة" : "Textile & Material Library"}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 dark:text-white mb-2">
            {ar ? "الخامات الصيفية المعتمدة في التشكيلة" : "Summer 2027 Material Palette"}
          </h2>
          <p className="text-stone-600 dark:text-stone-300 text-sm sm:text-base leading-relaxed">
            {ar
              ? "تم انتقاء الخامات بناءً على توفرها وقابليتها للتشغيل والراحة الفائقة في درجات الحرارة المرتفعة، مع الحفاظ على التسميات التجارية المعتمدة في دراسة السوق."
              : "Carefully curated commercial fabrics optimized for Mediterranean and Arabian Gulf heat, soft skin touch, seam stability, and low shrinkage."}
          </p>
        </div>

        {/* Fabrics Visual Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {summer2027Fabrics.map((fabric) => (
            <div
              key={fabric.id}
              className="rounded-3xl bg-white dark:bg-stone-800/80 border border-stone-200 dark:border-stone-700/70 p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:border-amber-400/50 flex flex-col justify-between group"
            >
              <div>
                {/* Top Badge: Category & Code */}
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 text-xs font-bold tracking-wide">
                    {ar
                      ? fabric.category === "natural"
                        ? "ألياف طبيعية"
                        : fabric.category === "synthetic"
                        ? "ألياف صناعية متطورة"
                        : "مزيج خامات"
                      : fabric.category.toUpperCase()}
                  </span>
                  <span className="text-xs text-stone-500 dark:text-stone-400 font-mono font-bold bg-stone-100 dark:bg-stone-700/60 px-2 py-0.5 rounded">
                    {fabric.usedInCount} {ar ? "موديل بالتشكيلة" : "styles"}
                  </span>
                </div>

                {/* Fabric Titles */}
                <h3 className="text-xl font-bold text-stone-900 dark:text-white mb-1 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                  {ar ? fabric.nameAr : fabric.nameEn}
                </h3>
                <p className="text-xs font-medium text-amber-700 dark:text-amber-400/90 mb-4 font-mono">
                  {ar ? fabric.nameEn : fabric.nameAr}
                </p>

                {/* Description */}
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed mb-5">
                  {ar ? fabric.descriptionAr : fabric.descriptionEn}
                </p>
              </div>

              {/* Suitable For Pill */}
              <div className="pt-4 border-t border-stone-100 dark:border-stone-700/60">
                <div className="text-[11px] font-semibold text-stone-400 mb-1.5 uppercase tracking-wider">
                  {ar ? "أبرز الاستخدامات في التشكيلة:" : "Key Style Applications:"}
                </div>
                <div className="text-xs font-medium text-stone-800 dark:text-stone-200">
                  {ar ? fabric.suitableForAr : fabric.suitableForEn}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Note on Trade Names */}
        <div className="mt-8 p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-800 dark:text-amber-300 flex items-start gap-2.5">
          <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
          <span>
            {ar
              ? "ملاحظة فنية: أسماء الخامات الواردة أعلاه هي التسميات التجارية المعتمدة في دراسة السوق التخطيطية. يتم تسليم بطاقة المواصفات الفنية المعتمدة وتحليل التركيب النسيجي ونسبة الألياف مع العينات المعتمدة لكل طلب تصنيع."
              : "Technical notice: Material names reflect validated commercial trade designations from the market study. Detailed fiber composition and technical lab certificates are issued with verified pre-production sample approvals."}
          </span>
        </div>
      </div>
    </section>
  );
}
