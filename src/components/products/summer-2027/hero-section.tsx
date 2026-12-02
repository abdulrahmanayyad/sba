import { ArrowDown, FileText } from "lucide-react";
import { Reveal } from "@/components/home/reveal";
import { useLanguage } from "@/i18n/language-context";

interface HeroSectionProps {
  onExploreClick: () => void;
  onRequestQuoteClick: () => void;
}

const HERO_BG = encodeURI("/Background/Homepage Summer 2027 Collection.jpg");

export function HeroSection({ onExploreClick, onRequestQuoteClick }: HeroSectionProps) {
  const { language } = useLanguage();
  const ar = language === "AR";

  const metrics = [
    {
      value: "100",
      labelAr: "موديل",
      labelEn: "Models",
      detailAr: "تصميم مدروس، خامات مختارة، معايير عالمية",
      detailEn: "Considered design, selected fabrics, global standards",
    },
    {
      value: "20,000",
      labelAr: "قطعة",
      labelEn: "Pieces",
      detailAr: "200 قطعة لكل موديل",
      detailEn: "200 pieces per model",
    },
    {
      value: "50",
      labelAr: "موديل حريمي",
      labelEn: "Women's Models",
      detailAr: "بيجامات، أرواب، كاشات",
      detailEn: "Pajamas, robes, cover-ups",
    },
    {
      value: "50",
      labelAr: "موديل أطفالي",
      labelEn: "Kids' Models",
      detailAr: "بيجامات، أطقم، شورتات",
      detailEn: "Pajamas, sets, shorts",
    },
  ];

  return (
    <>
      {/* Hero with background image — same pattern as other site pages */}
      <section className="relative w-full min-h-[calc(70svh-76px)] overflow-hidden text-white flex flex-col justify-center">
        <img
          src={HERO_BG}
          alt={ar ? "تشكيلة صيف 2027 — مجموعة سامي بن عياد" : "Summer 2027 Collection — Sami Bin Ayyad Group"}
          className="absolute inset-0 size-full object-cover object-center pointer-events-none select-none"
          fetchPriority="high"
        />
        <div className="group-hero-overlay absolute inset-0 bg-slate-950/65 backdrop-blur-[1px] pointer-events-none" />

        <div className="site-container relative z-10 flex min-h-[inherit] flex-col justify-center py-16 sm:py-24">
          <Reveal>
            {/* Page eyebrow title — site-wide style */}
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/50 px-4 py-1.5 text-xs font-bold tracking-wide text-white/95 backdrop-blur-md shadow-md">
              <span className="size-2 rounded-full bg-brand-orange animate-pulse" />
              <span>{ar ? "تشكيلة صيف 2027" : "Summer 2027 Collection"}</span>
            </div>

            <h1 className="mt-2 max-w-4xl font-head text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight tracking-tight text-white drop-shadow-md">
              {ar ? "تشكيلات حريمي & أطفالي" : "Women's & Kids' Collections"}
            </h1>

            <p className="mt-3.5 max-w-3xl text-sm sm:text-base leading-relaxed text-white/90 drop-shadow-sm">
              {ar
                ? "تشكيلة صيفية متكاملة | تصميم وتصنيع بمعايير احترافية"
                : "A complete summer collection | Designed and manufactured to professional standards"}
            </p>

            {/* Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExploreClick}
                className="px-6 py-3 rounded-full bg-brand-green hover:bg-brand-orange text-white font-bold text-sm transition-all duration-300 shadow-lg flex items-center gap-2 cursor-pointer"
              >
                <span>{ar ? "استكشف الموديلات" : "Explore Models"}</span>
                <ArrowDown className="size-4" />
              </button>
              <button
                type="button"
                onClick={onRequestQuoteClick}
                className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/30 font-bold text-sm transition-all duration-300 backdrop-blur-md flex items-center gap-2 cursor-pointer"
              >
                <FileText className="size-4" />
                <span>{ar ? "طلب عرض سعر" : "Request a Quote"}</span>
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Key metrics — directly after the background, matching site-wide card design */}
      <section className="w-full py-8 sm:py-10 bg-background border-b border-border/60">
        <div className="site-container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {metrics.map((m, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-border/80 bg-background/80 p-5 sm:p-6 shadow-xs backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-brand-green/50 hover:shadow-[0_12px_28px_-6px_rgba(22,135,108,0.18)]"
              >
                <div className="text-3xl sm:text-4xl font-black text-brand-orange font-mono tracking-tight">
                  {m.value}
                </div>
                <div className="mt-1.5 text-sm sm:text-base font-bold text-foreground font-head">
                  {ar ? m.labelAr : m.labelEn}
                </div>
                <div className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  {ar ? m.detailAr : m.detailEn}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
