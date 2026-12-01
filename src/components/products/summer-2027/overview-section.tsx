import { Heart, Sparkles, Check, ArrowRight, ArrowLeft } from "lucide-react";
import { useLanguage } from "@/i18n/language-context";

interface OverviewSectionProps {
  onSelectGender: (gender: "women" | "kids", subcategory?: string) => void;
}

export function OverviewSection({ onSelectGender }: OverviewSectionProps) {
  const { language } = useLanguage();
  const ar = language === "AR";
  const ArrowIcon = ar ? ArrowLeft : ArrowRight;

  const womenCategories = [
    { nameAr: "بيجامات صيفية خفيفة", nameEn: "Summer Pajama Sets", count: 10, type: "بيجامات" },
    { nameAr: "قمصان وملابس نوم فاخرة", nameEn: "Nightgowns & Sleepwear", count: 8, type: "قمصان نوم" },
    { nameAr: "أرواب وكيمونو منزلي", nameEn: "House Robes & Kimonos", count: 4, type: "أرواب منزلية" },
    { nameAr: "أطقم هوم وير قطنية", nameEn: "Casual Cotton Homewear", count: 12, type: "هوم وير" },
    { nameAr: "جلابيات منزلية واسعة", nameEn: "Kaftans & Relaxed Dresses", count: 4, type: "جلابيات منزلية" },
    { nameAr: "كاش مايوه وأزياء شاطئ", nameEn: "Beach Cover-Ups & Kaftans", count: 8, type: "كاش مايوه" },
    { nameAr: "مايوه ومايوه محتشم", nameEn: "Swimwear & Modest Swimwear", count: 4, type: "مايوه محتشم" },
  ];

  const kidsCategories = [
    { nameAr: "ملابس وأطقم رضع وحديثي ولادة", nameEn: "Infant & Babywear Rompers", count: 8, type: "رضع" },
    { nameAr: "بيجامات أطفال مريحة", nameEn: "Kids' Sleepwear & Pajamas", count: 8, type: "بيجامات أطفال" },
    { nameAr: "فساتين صيفية بناتي", nameEn: "Girls' Summer Dresses", count: 6, type: "فساتين بناتي" },
    { nameAr: "أطقم كاجوال بناتي وأولادي", nameEn: "Girls' & Boys' Casual Sets", count: 12, type: "أطقم أولادي" },
    { nameAr: "تيشيرتات وشورتات قطنية", nameEn: "Cotton T-Shirts & Shorts", count: 8, type: "تيشيرتات" },
    { nameAr: "أطقم رياضية وصيفية", nameEn: "Sport & Playwear Sets", count: 4, type: "أطقم رياضية" },
    { nameAr: "مايوه وملابس شاطئ أطفال", nameEn: "Kids' Swimwear & Beachwear", count: 4, type: "مايوه أطفال" },
  ];

  return (
    <section className="py-16 md:py-24 bg-stone-50 dark:bg-stone-900 border-b border-stone-200 dark:border-stone-800">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{ar ? "تقسيم التشكيلة المعتمدة" : "Curated Collection Pillars"}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 dark:text-white mb-3">
            {ar ? "قسمان رئيسيان · 100 تصميم حصري" : "Two Core Pillars · 100 Exclusive Styles"}
          </h2>
          <p className="text-stone-600 dark:text-stone-300 text-base sm:text-lg">
            {ar
              ? "تم حصر التصاميم النسائية بدقة في الملابس المنزلية والبيجامات وملابس الشاطئ فقط (دون أي ملابس خروج)، مع تخصيص قسم الأطفال للأطقم المريحة والرضع وأزياء السباحة."
              : "Strictly focused on women's loungewear, sleepwear, and resort wear (excluding outerwear), paired with playful, gentle-on-skin kids' everyday and beach apparel."}
          </p>
        </div>

        {/* 2 Big Editorial Pillar Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Pillar 1: Women's Collection */}
          <div className="rounded-3xl bg-white dark:bg-stone-800/90 border border-stone-200 dark:border-stone-700/70 p-7 sm:p-9 shadow-xl shadow-stone-200/50 dark:shadow-none flex flex-col justify-between hover:border-amber-400/60 transition-all duration-300 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-48 h-48 bg-rose-500/5 dark:bg-rose-500/10 rounded-bl-full pointer-events-none" />
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full bg-rose-100 dark:bg-rose-950/70 text-rose-800 dark:text-rose-300 text-xs font-bold tracking-wide">
                  {ar ? "تشكيلة السيدات المنزلية" : "Women's Homewear Line"}
                </span>
                <span className="text-2xl font-black font-mono text-stone-900 dark:text-white">
                  50 {ar ? "موديل" : "Designs"}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white mb-2">
                {ar ? "الملابس النسائية المنزلية والشاطئ" : "Women's Homewear & Beachwear"}
              </h3>
              <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 mb-6 leading-relaxed">
                {ar
                  ? "50 تصميماً يجمع بين النعومة الفائقة والأناقة الهادئة في البيت والشاطئ؛ تشمل البيجامات القطنية، قمصان النوم الساتان والروزالين، أرواب الكيمونو، والجلابيات الخفيفة."
                  : "50 breathable, elegant silhouettes spanning single-jersey cotton pajamas, Armani satin nightwear, lightweight robes, and resort beach cover-ups."}
              </p>

              {/* Subcategory List with Counts */}
              <div className="space-y-2 mb-8">
                {womenCategories.map((c, i) => (
                  <button
                    key={i}
                    onClick={() => onSelectGender("women", c.type)}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl bg-stone-50 dark:bg-stone-800 hover:bg-amber-50 dark:hover:bg-stone-700/60 border border-stone-200/70 dark:border-stone-700 transition-colors text-left text-xs sm:text-sm group/item cursor-pointer"
                  >
                    <span className="font-semibold text-stone-800 dark:text-stone-200 group-hover/item:text-amber-600 dark:group-hover/item:text-amber-400 flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-amber-500" />
                      {ar ? c.nameAr : c.nameEn}
                    </span>
                    <span className="text-xs text-stone-500 dark:text-stone-400 font-mono">
                      {c.count} {ar ? "موديل" : "styles"}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => onSelectGender("women")}
              className="w-full py-3.5 px-6 rounded-xl bg-stone-900 dark:bg-amber-500 hover:bg-stone-800 dark:hover:bg-amber-400 text-white dark:text-stone-950 font-bold text-sm sm:text-base transition-colors flex items-center justify-center gap-2 shadow-md cursor-pointer"
            >
              <span>{ar ? "تصفح موديلات السيدات (50 موديلاً)" : "View All 50 Women's Styles"}</span>
              <ArrowIcon className="w-4 h-4" />
            </button>
          </div>

          {/* Pillar 2: Kids Collection */}
          <div className="rounded-3xl bg-white dark:bg-stone-800/90 border border-stone-200 dark:border-stone-700/70 p-7 sm:p-9 shadow-xl shadow-stone-200/50 dark:shadow-none flex flex-col justify-between hover:border-amber-400/60 transition-all duration-300 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-48 h-48 bg-sky-500/5 dark:bg-sky-500/10 rounded-bl-full pointer-events-none" />
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950/70 text-sky-800 dark:text-sky-300 text-xs font-bold tracking-wide">
                  {ar ? "تشكيلة الأطفال والرضع" : "Kids & Babywear Line"}
                </span>
                <span className="text-2xl font-black font-mono text-stone-900 dark:text-white">
                  50 {ar ? "موديل" : "Designs"}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white mb-2">
                {ar ? "ملابس الأطفال وحديثي الولادة" : "Kids, Toddlers & Infant Wear"}
              </h3>
              <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 mb-6 leading-relaxed">
                {ar
                  ? "50 تصميماً مخصصاً لبشرة الأطفال الحساسة؛ بأقمشة قطن إنترلوك وسنجل ليكرا صديقة للجلد، تشمل سالوبيتات الرضع، بيجامات أولادي وبناتي، وأطقم الشاطئ والسباحة."
                  : "50 skin-safe styles tailored with OEKO-TEX compliant cotton interlock and jersey, covering infant rompers, kids' pajamas, summer play sets, and swim shorts."}
              </p>

              {/* Subcategory List with Counts */}
              <div className="space-y-2 mb-8">
                {kidsCategories.map((c, i) => (
                  <button
                    key={i}
                    onClick={() => onSelectGender("kids", c.type)}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl bg-stone-50 dark:bg-stone-800 hover:bg-amber-50 dark:hover:bg-stone-700/60 border border-stone-200/70 dark:border-stone-700 transition-colors text-left text-xs sm:text-sm group/item cursor-pointer"
                  >
                    <span className="font-semibold text-stone-800 dark:text-stone-200 group-hover/item:text-amber-600 dark:group-hover/item:text-amber-400 flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-sky-500" />
                      {ar ? c.nameAr : c.nameEn}
                    </span>
                    <span className="text-xs text-stone-500 dark:text-stone-400 font-mono">
                      {c.count} {ar ? "موديل" : "styles"}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => onSelectGender("kids")}
              className="w-full py-3.5 px-6 rounded-xl bg-stone-900 dark:bg-amber-500 hover:bg-stone-800 dark:hover:bg-amber-400 text-white dark:text-stone-950 font-bold text-sm sm:text-base transition-colors flex items-center justify-center gap-2 shadow-md cursor-pointer"
            >
              <span>{ar ? "تصفح موديلات الأطفال (50 موديلاً)" : "View All 50 Kids' Styles"}</span>
              <ArrowIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
