import { ArrowDown, FileText } from "lucide-react";
import { Reveal } from "@/components/home/reveal";
import { PageHeroIllustration } from "@/components/site/editorial-illustrations";
import { useLanguage } from "@/i18n/language-context";

interface HeroSectionProps {
  onExploreClick: () => void;
  onRequestQuoteClick: () => void;
}

export function HeroSection({ onExploreClick, onRequestQuoteClick }: HeroSectionProps) {
  const { language } = useLanguage();
  const ar = language === "AR";

  return (
    <section className="relative w-full min-h-[calc(70svh-76px)] overflow-hidden text-foreground border-b border-brand-green/15 flex flex-col justify-center">
      <PageHeroIllustration
        variant="garment"
        title={ar ? "تشكيلة صيف 2027 — مجموعة سامي بن عياد" : "Summer 2027 Collection — Sami Bin Ayyad Group"}
      />
      <div className="group-hero-overlay absolute inset-0 bg-gradient-to-b from-white/40 via-white/15 to-white/75 pointer-events-none" />

      <div className="site-container relative z-10 flex min-h-[inherit] flex-col justify-center py-16 sm:py-24">
        <Reveal>
          {/* Page eyebrow title — site-wide style */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-green/25 bg-white/85 px-4 py-1.5 text-xs font-bold tracking-wide text-brand-green-text backdrop-blur-md shadow-sm">
            <span className="size-2 rounded-full bg-brand-orange animate-pulse" />
            <span>{ar ? "تشكيلة صيف 2027" : "Summer 2027 Collection"}</span>
          </div>

          <h1 className="mt-2 max-w-4xl font-head text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight tracking-tight text-slate-900">
            {ar ? "تشكيلات حريمي & أطفالي" : "Women's & Kids' Collections"}
          </h1>

          <p className="mt-3.5 max-w-3xl text-sm sm:text-base font-medium leading-relaxed text-slate-700">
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
              className="px-6 py-3 rounded-full bg-white/85 hover:bg-brand-orange hover:text-white text-slate-900 border border-brand-green/30 font-bold text-sm transition-all duration-300 backdrop-blur-md shadow-sm flex items-center gap-2 cursor-pointer"
            >
              <FileText className="size-4" />
              <span>{ar ? "طلب عرض سعر" : "Request a Quote"}</span>
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
