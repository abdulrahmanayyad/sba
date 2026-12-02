import { CheckCircle2, FlaskConical, Store } from "lucide-react";
import { ApparelFlag } from "@/components/trade/apparel/apparel-flag";
import { useLanguage } from "@/i18n/language-context";
import { targetMarkets } from "@/data/summer-2027-collection";

export function MarketsSection() {
  const { language } = useLanguage();
  const ar = language === "AR";

  return (
    <section className="py-16 md:py-24 bg-stone-50 dark:bg-stone-900/60 border-b border-stone-200 dark:border-stone-800">
      <div className="site-container">
        {/* Section Header — Centered */}
        <div className="max-w-3xl mx-auto flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/80 px-3.5 py-1 text-xs font-bold tracking-wide text-foreground backdrop-blur-md mb-4">
            <span className="size-1.5 rounded-full bg-brand-orange animate-pulse" />
            <span>{ar ? "قنوات البيع والتوزيع المستهدفة" : "Commercial Distribution & Target Markets"}</span>
          </div>
          <h2 className="w-full text-center font-head text-3xl sm:text-4xl font-bold text-stone-900 dark:text-white mb-2">
            {ar ? "السوق المستهدف في مصر والسعودية" : "Target Markets in Egypt & Saudi Arabia"}
          </h2>
          <p className="w-full text-center text-stone-600 dark:text-stone-300 text-sm sm:text-base leading-relaxed">
            {ar
              ? "استراتيجية توزيع مدروسة لقنوات البيع المعتمدة"
              : "A structured distribution strategy across approved sales channels"}
          </p>
        </div>

        {/* 2 Target Markets Columns — Full Width */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 xl:gap-8 w-full">
          {targetMarkets.map((m, idx) => (
            <div
              key={idx}
              className="rounded-3xl bg-white dark:bg-stone-800/90 border border-stone-200 dark:border-stone-700/70 p-6 sm:p-8 shadow-sm flex flex-col justify-between"
            >
              <div>
                {/* Market Header with official ApparelFlag (same as Global Opportunities page) */}
                <div className="flex items-center gap-3 mb-4">
                  <ApparelFlag
                    codeOrName={m.flag}
                    alt={ar ? m.marketAr : m.marketEn}
                    className="h-6 w-9"
                  />
                  <div>
                    <h3 className="text-2xl font-bold text-stone-900 dark:text-white">
                      {ar ? m.marketAr : m.marketEn}
                    </h3>
                    <p className="text-xs text-stone-500 dark:text-stone-400">
                      {ar ? (idx === 0 ? "السوق المحلي الأساسي (B2B الأولية)" : "محور التوسع التصديري الإقليمي") : m.summaryEn}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-stone-600 dark:text-stone-300 mb-6 leading-relaxed">
                  {ar ? m.summaryAr : m.summaryEn}
                </p>

                {/* Channels List */}
                <div className="space-y-3 mb-4">
                  {m.channels.map((ch, i) => {
                    const isRecommended = ch.type === "recommended";
                    return (
                      <div
                        key={i}
                        className={`p-4 rounded-2xl border transition-all ${
                          isRecommended
                            ? "bg-brand-green/5 dark:bg-brand-green/10 border-brand-green/25"
                            : "bg-stone-50 dark:bg-stone-800/40 border-stone-200/60 dark:border-stone-700/40"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="font-bold text-stone-900 dark:text-white text-sm flex items-center gap-2">
                            {isRecommended ? (
                              <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0" />
                            ) : (
                              <FlaskConical className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
                            )}
                            {ar ? ch.nameAr : ch.nameEn}
                          </span>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-tight uppercase ${
                              isRecommended
                                ? "bg-brand-green text-white"
                                : "bg-sky-100 dark:bg-sky-950/80 text-sky-800 dark:text-sky-300 border border-sky-300/50"
                            }`}
                          >
                            {isRecommended
                              ? ar
                                ? "قناة موصى بها"
                                : "Recommended"
                              : ar
                              ? "قناة اختبارية"
                              : "Test Channel"}
                          </span>
                        </div>
                        <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed pl-6 rtl:pr-6 rtl:pl-0">
                          {ar ? ch.descriptionAr : ch.descriptionEn}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Market Strategy Footnote */}
              <div className="pt-4 border-t border-stone-100 dark:border-stone-700/60 text-xs text-stone-500 dark:text-stone-400 flex items-center gap-2">
                <Store className="w-3.5 h-3.5 text-brand-orange" />
                <span>
                  {ar
                    ? "الدفعة الموصى بها: باقات 24 أو 36 قطعة لكل تاجر مع توزيع متناسق للمقاسات."
                    : "Recommended batch allocation: 24 to 36 pieces per merchant assortment with standard size curves."}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
