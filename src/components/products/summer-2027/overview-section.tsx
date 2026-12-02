import { Check, ArrowRight, ArrowLeft } from "lucide-react";
import { useLanguage } from "@/i18n/language-context";

interface OverviewSectionProps {
  onSelectGender: (gender: "women" | "kids", subcategory?: string) => void;
}

export function OverviewSection({ onSelectGender }: OverviewSectionProps) {
  const { language } = useLanguage();
  const ar = language === "AR";
  const ArrowIcon = ar ? ArrowLeft : ArrowRight;

  const womenCategories = [
    { nameAr: "بيجامات هوم وير", nameEn: "Homewear Pajamas", count: 10, type: "بيجامات" },
    { nameAr: "قمصان هوم وير", nameEn: "Homewear Nightgowns", count: 8, type: "قمصان نوم" },
    { nameAr: "أرواب هوم وير", nameEn: "Homewear Robes", count: 4, type: "أرواب منزلية" },
    { nameAr: "طقم هوم وير", nameEn: "Homewear Sets", count: 12, type: "هوم وير" },
    { nameAr: "فساتين هوم وير", nameEn: "Homewear Dresses", count: 4, type: "جلابيات منزلية" },
    { nameAr: "كاش مايوه", nameEn: "Beach Cover-Ups", count: 8, type: "كاش مايوه" },
    { nameAr: "مايوه", nameEn: "Swimwear", count: 4, type: "مايوه محتشم" },
  ];

  const kidsCategories = [
    { nameAr: "حديثي الولادة", nameEn: "Newborn & Babywear", count: 8, type: "حديثي الولادة" },
    { nameAr: "بيجامات منزلي", nameEn: "Homewear Pajamas", count: 8, type: "بيجامات أطفال" },
    { nameAr: "فساتين بناتي", nameEn: "Girls' Dresses", count: 6, type: "فساتين بناتي" },
    { nameAr: "أطقم كاجوال", nameEn: "Casual Sets", count: 12, type: "أطقم أولادي" },
    { nameAr: "أطقم قطنية", nameEn: "Cotton Sets", count: 8, type: "تيشيرتات" },
    { nameAr: "أطقم رياضية", nameEn: "Sportswear Sets", count: 4, type: "أطقم رياضية" },
    { nameAr: "مايوه", nameEn: "Swimwear", count: 4, type: "مايوه أطفال" },
  ];

  return (
    <section className="py-16 md:py-24 bg-stone-50 dark:bg-stone-900 border-b border-stone-200 dark:border-stone-800">
      <div className="site-container">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/80 px-3.5 py-1 text-xs font-bold tracking-wide text-foreground backdrop-blur-md mb-4">
            <span className="size-1.5 rounded-full bg-brand-orange animate-pulse" />
            <span>{ar ? "تقسيم التشكيلة المعتمدة" : "Curated Collection Pillars"}</span>
          </div>
          <h2 className="w-full text-center font-head text-3xl sm:text-4xl font-bold text-stone-900 dark:text-white mb-3">
            {ar ? "تشكيلات 2027 · تصاميم مختارة بعناية" : "2027 Collections · Carefully Curated Designs"}
          </h2>
          <p className="w-full text-center text-stone-600 dark:text-stone-300 text-base sm:text-lg">
            {ar
              ? "تشكيلة متكاملة من الأزياء الحريمي والأطفالي، تجمع بين تنوع التصميمات وراحة الاستخدام وجودة الخامات"
              : "A complete collection of women's and kids' apparel combining design variety, everyday comfort, and quality fabrics"}
          </p>
        </div>

        {/* 2 Big Editorial Pillar Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 xl:gap-8 w-full">
          {/* Pillar 1: Women's Collection */}
          <div className="rounded-3xl bg-white dark:bg-stone-800/90 border border-stone-200 dark:border-stone-700/70 p-7 sm:p-9 shadow-xl shadow-stone-200/50 dark:shadow-none flex flex-col justify-between hover:border-amber-400/60 transition-all duration-300 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-48 h-48 bg-rose-500/5 dark:bg-rose-500/10 rounded-bl-full pointer-events-none" />
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full bg-rose-100 dark:bg-rose-950/70 text-rose-800 dark:text-rose-300 text-xs font-bold tracking-wide">
                  {ar ? "تشكيلة الموديلات الحريمي" : "Women's Models Collection"}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white mb-2">
                {ar ? "الملابس المنزلية والداخلية" : "Homewear & Loungewear"}
              </h3>
              <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 mb-6 leading-relaxed">
                {ar
                  ? "تصاميم مختارة بعناية، تمزج بين الراحة والأناقة في مختلف الأوقات؛ من البيجامات القطنية، وقمصان النوم الساتان والروزالين"
                  : "Carefully selected designs blending comfort and elegance for every moment; from cotton pajamas to satin and rosaline nightwear"}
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
              type="button"
              onClick={() => onSelectGender("women")}
              className="w-full py-3.5 px-6 rounded-full bg-brand-green hover:bg-brand-orange text-white font-bold text-sm sm:text-base transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:-translate-y-0.5 cursor-pointer"
            >
              <span>{ar ? "تصفح الموديلات الحريمي" : "Browse Women's Models"}</span>
              <ArrowIcon className="w-4 h-4" />
            </button>
          </div>

          {/* Pillar 2: Kids Collection */}
          <div className="rounded-3xl bg-white dark:bg-stone-800/90 border border-stone-200 dark:border-stone-700/70 p-7 sm:p-9 shadow-xl shadow-stone-200/50 dark:shadow-none flex flex-col justify-between hover:border-amber-400/60 transition-all duration-300 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-48 h-48 bg-sky-500/5 dark:bg-sky-500/10 rounded-bl-full pointer-events-none" />
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950/70 text-sky-800 dark:text-sky-300 text-xs font-bold tracking-wide">
                  {ar ? "تشكيلة الموديلات الأطفالي" : "Kids' Models Collection"}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white mb-2">
                {ar ? "الملابس المنزلية والكاجوال" : "Homewear & Casual Wear"}
              </h3>
              <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 mb-6 leading-relaxed">
                {ar
                  ? "تصاميم مخصصة لبشرة الأطفال الحساسة بأقمشة قطن آمنة للجلد"
                  : "Designs tailored for children's sensitive skin with skin-safe cotton fabrics"}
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
              type="button"
              onClick={() => onSelectGender("kids")}
              className="w-full py-3.5 px-6 rounded-full bg-brand-green hover:bg-brand-orange text-white font-bold text-sm sm:text-base transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:-translate-y-0.5 cursor-pointer"
            >
              <span>{ar ? "تصفح موديلات الأطفال" : "Browse Kids' Models"}</span>
              <ArrowIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
