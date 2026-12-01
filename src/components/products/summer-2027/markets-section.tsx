import { Globe2, CheckCircle2, FlaskConical, TrendingUp, Store, Shield } from "lucide-react";
import { useLanguage } from "@/i18n/language-context";
import { targetMarkets } from "@/data/summer-2027-collection";

export function MarketsSection() {
  const { language } = useLanguage();
  const ar = language === "AR";

  return (
    <section className="py-16 md:py-24 bg-stone-50 dark:bg-stone-900/60 border-b border-stone-200 dark:border-stone-800">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Globe2 className="w-3.5 h-3.5" />
            <span>{ar ? "قنوات البيع والتوزيع المستهدفة" : "Commercial Distribution & Target Markets"}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 dark:text-white mb-2">
            {ar ? "السوق المستهدف: مصر والتوسع في المملكة العربية السعودية" : "Target Markets: Egypt & Saudi Arabia Expansion"}
          </h2>
          <p className="text-stone-600 dark:text-stone-300 text-sm sm:text-base leading-relaxed">
            {ar
              ? "استراتيجية توزيع مدروسة تفصل بصرياً بين قنوات الجملة الموصى بها كأولوية أولى، والقنوات الرقمية الاختبارية لقياس الطلب دون التورط في تكاليف تشغيلية مرتفعة."
              : "Clear go-to-market structure distinguishing core recommended wholesale channels from experimental digital direct-to-consumer pilots."}
          </p>
        </div>

        {/* 2 Target Markets Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {targetMarkets.map((m, idx) => (
            <div
              key={idx}
              className="rounded-3xl bg-white dark:bg-stone-800/90 border border-stone-200 dark:border-stone-700/70 p-6 sm:p-8 shadow-sm flex flex-col justify-between"
            >
              <div>
                {/* Market Header */}
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{m.flag}</span>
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
                            ? "bg-amber-50/50 dark:bg-amber-950/20 border-amber-200/80 dark:border-amber-800/40"
                            : "bg-stone-50 dark:bg-stone-800/40 border-stone-200/60 dark:border-stone-700/40"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="font-bold text-stone-900 dark:text-white text-sm flex items-center gap-2">
                            {isRecommended ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                            ) : (
                              <FlaskConical className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
                            )}
                            {ar ? ch.nameAr : ch.nameEn}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold tracking-tight uppercase ${
                              isRecommended
                                ? "bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-300/50"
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
                <Store className="w-3.5 h-3.5 text-amber-500" />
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
