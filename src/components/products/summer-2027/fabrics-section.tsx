import { useLanguage } from "@/i18n/language-context";
import { summer2027Fabrics } from "@/data/summer-2027-collection";

interface FabricsSectionProps {
  onFilterByFabric?: (fabricName: string) => void;
}

export function FabricsSection(_props: FabricsSectionProps) {
  const { language } = useLanguage();
  const ar = language === "AR";

  return (
    <section className="py-16 md:py-24 bg-stone-100 dark:bg-stone-900/50 border-y border-stone-200 dark:border-stone-800">
      <div className="site-container">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/80 px-3.5 py-1 text-xs font-bold tracking-wide text-foreground backdrop-blur-md mb-4">
            <span className="size-1.5 rounded-full bg-brand-orange animate-pulse" />
            <span>{ar ? "الخامات المستخدمة في التشكيلات" : "Collection Fabrics"}</span>
          </div>
          <h2 className="font-head text-3xl sm:text-4xl font-bold text-stone-900 dark:text-white mb-2">
            {ar ? "الخامات المعتمدة في التشكيلة" : "Approved Collection Fabrics"}
          </h2>
          <p className="text-stone-600 dark:text-stone-300 text-sm sm:text-base leading-relaxed">
            {ar
              ? "تم انتقاء الخامات بناءً على توفرها وقابليتها للتشغيل والراحة الفائقة في درجات الحرارة المرتفعة"
              : "Carefully selected fabrics chosen for availability, workability, and superior comfort in high temperatures"}
          </p>
        </div>

        {/* Fabrics Visual Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {summer2027Fabrics.map((fabric) => (
            <div
              key={fabric.id}
              className="rounded-3xl bg-white dark:bg-stone-800/80 border border-stone-200 dark:border-stone-700/70 p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:border-brand-green/50 flex flex-col justify-between group"
            >
              <div>
                {/* Top Badges: Fiber Type (Green) & Models Count (Orange) */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-brand-green text-white text-xs font-bold tracking-wide shadow-xs">
                    {ar
                      ? fabric.category === "natural"
                        ? "ألياف طبيعية"
                        : fabric.category === "synthetic"
                        ? "ألياف صناعية متطورة"
                        : "مزيج خامات"
                      : fabric.category.toUpperCase()}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-brand-orange text-white text-xs font-mono font-bold shadow-xs">
                    {fabric.usedInCount} {ar ? "موديل بالتشكيلة" : "styles"}
                  </span>
                </div>

                {/* Fabric Titles */}
                <h3 className="text-xl font-bold text-stone-900 dark:text-white mb-1 group-hover:text-brand-green transition-colors">
                  {ar ? fabric.nameAr : fabric.nameEn}
                </h3>
                <p className="text-xs font-medium text-brand-orange mb-4 font-mono">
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
      </div>
    </section>
  );
}
