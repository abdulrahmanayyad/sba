import { Factory, ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";
import { useLanguage } from "@/i18n/language-context";
import { manufacturingJourney } from "@/data/summer-2027-collection";

export function ManufacturingSection() {
  const { language } = useLanguage();
  const ar = language === "AR";

  return (
    <section className="py-16 md:py-24 bg-white dark:bg-stone-950 border-b border-stone-200 dark:border-stone-800">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Factory className="w-3.5 h-3.5" />
            <span>{ar ? "دورة الإنتاج والتصنيع الكاملة" : "Manufacturing & Production Pipeline"}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 dark:text-white mb-2">
            {ar ? "رحلة تصنيع التشكيلة في 10 مراحل قياسية" : "10-Step Precision Manufacturing Journey"}
          </h2>
          <p className="text-stone-600 dark:text-stone-300 text-sm sm:text-base leading-relaxed">
            {ar
              ? "من الفكرة ودراسة السوق حتى التعبئة والتغليف النهائي للتصدير؛ نتبع في قطاع الملابس الجاهزة بمجموعة سامي بن عياد أعلى معايير ضبط الجودة والتوقيتات الصارمة."
              : "From market analytics and digital pattern drafting to high-precision sewing and export carton packing, every batch undergoes verified quality assurance."}
          </p>
        </div>

        {/* 10 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {manufacturingJourney.map((step) => (
            <div
              key={step.step}
              className="rounded-2xl bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Step Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-stone-200 dark:bg-stone-800">
                  <img
                    src={step.image}
                    alt={ar ? step.titleAr : step.titleEn}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-2 left-2 rtl:right-2 rtl:left-auto w-7 h-7 rounded-lg bg-stone-950/80 backdrop-blur-md text-amber-400 font-mono text-xs font-bold flex items-center justify-center shadow">
                    {step.step}
                  </div>
                </div>

                {/* Step Body */}
                <div className="p-4 sm:p-5">
                  <h3 className="text-sm sm:text-base font-bold text-stone-900 dark:text-white mb-2 leading-snug group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                    {ar ? step.titleAr : step.titleEn}
                  </h3>
                  <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                    {ar ? step.descriptionAr : step.descriptionEn}
                  </p>
                </div>
              </div>

              {/* Step Footer Badge */}
              <div className="p-4 pt-0">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-amber-700 dark:text-amber-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{ar ? "معايير معتمدة AQL 2.5" : "Verified Quality Standard"}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
