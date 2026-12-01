import { Link } from "@tanstack/react-router";
import { ArrowDown, Layers, Sparkles, FileText, CheckCircle2, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/i18n/language-context";
import { summer2027Summary } from "@/data/summer-2027-collection";

interface HeroSectionProps {
  onExploreClick: () => void;
  onRequestQuoteClick: () => void;
}

export function HeroSection({ onExploreClick, onRequestQuoteClick }: HeroSectionProps) {
  const { language } = useLanguage();
  const ar = language === "AR";

  const metrics = [
    {
      value: "100",
      labelAr: "موديل وتصميم حصري",
      labelEn: "Curated Designs",
      detailAr: "50 نسائي + 50 أطفال",
      detailEn: "50 Women's + 50 Kids'",
    },
    {
      value: "20,000",
      labelAr: "قطعة مخطط إنتاجها",
      labelEn: "Planned Pieces",
      detailAr: "200 قطعة لكل خط تصنيع",
      detailEn: "200 Pcs per Model Batch",
    },
    {
      value: "50",
      labelAr: "تصميماً نسائياً منزلياً",
      labelEn: "Women's Homewear",
      detailAr: "بيجامات، أرواب، كاش مايوه",
      detailEn: "Pajamas, Robes, Cover-ups",
    },
    {
      value: "50",
      labelAr: "تصميماً للأطفال والرضع",
      labelEn: "Kids' & Babywear",
      detailAr: "بيجامات، أطقم، شورتات، مايوه",
      detailEn: "Sets, Rompers, Beachwear",
    },
  ];

  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28 bg-gradient-to-b from-stone-900 via-stone-900 to-stone-950 text-white">
      {/* Background Ambience & Grid Pattern */}
      <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#d6b185_1px,transparent_1px)] [background-size:24px_24px]" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-sky-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs md:text-sm text-stone-400 mb-6">
          <Link to="/" className="hover:text-amber-300 transition-colors">
            {ar ? "الرئيسية" : "Home"}
          </Link>
          <span>/</span>
          <Link to="/products" className="hover:text-amber-300 transition-colors">
            {ar ? "المنتجات" : "Products"}
          </Link>
          <span>/</span>
          <span className="text-amber-300 font-medium">
            {ar ? "تشكيلة صيف 2027" : "Summer 2027 Collection"}
          </span>
        </div>

        {/* Hero Top Tag / Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-800/80 border border-stone-700/60 backdrop-blur-md mb-6 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span className="text-xs uppercase tracking-wider font-semibold text-stone-200">
            {ar ? "قطاع الملابس الجاهزة · تشكيلة تصديرية رسمية" : "Apparel Sector · Official Export Collection"}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          <span className="text-xs text-amber-300/90 font-mono">
            {summer2027Summary.seasonEn}
          </span>
        </div>

        {/* Hero Heading & Subtitles */}
        <div className="max-w-4xl">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-4 leading-[1.1]">
            {ar ? "تشكيلة صيف 2027" : "Summer 2027 Collection"}
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl font-medium text-amber-200/90 mb-6">
            {ar ? "ملابس نسائية منزلية & ملابس أطفال" : "Women's Homewear & Kidswear"}
          </p>
          <p className="text-base sm:text-lg text-stone-300 max-w-2xl leading-relaxed mb-10 font-normal">
            {ar
              ? "تشكيلة موسمية متكاملة طُورت استناداً إلى دراسات السوق والتخطيط الإنتاجي الدقيق وانتقاء أجود الخامات المريحة، مع قدرات تصنيع متقدمة تلبي متطلبات التوريد والتجارة الدولية."
              : "A curated seasonal collection developed through market research, product planning, material selection, and manufacturing capabilities tailored for regional and international wholesale distribution."}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-4 mb-16">
          <button
            onClick={onExploreClick}
            className="px-7 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-sm md:text-base transition-all duration-200 shadow-lg shadow-amber-500/20 hover:shadow-amber-500/30 flex items-center gap-2 group cursor-pointer"
          >
            <span>{ar ? "استكشف التشكيلة (100 موديل)" : "Explore Collection (100 Designs)"}</span>
            <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
          </button>
          <button
            onClick={onRequestQuoteClick}
            className="px-7 py-3.5 rounded-xl bg-stone-800/90 hover:bg-stone-700/90 text-white border border-stone-700 font-semibold text-sm md:text-base transition-all duration-200 backdrop-blur-md flex items-center gap-2 cursor-pointer shadow-sm hover:border-amber-400/40"
          >
            <FileText className="w-4 h-4 text-amber-400" />
            <span>{ar ? "طلب عرض سعر جملة" : "Request Wholesale Quotation"}</span>
          </button>
        </div>

        {/* Key Metrics - Apple Glass Island Style */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {metrics.map((m, idx) => (
            <div
              key={idx}
              className="p-5 md:p-6 rounded-2xl bg-stone-800/50 border border-stone-700/50 backdrop-blur-md hover:bg-stone-800/70 transition-all duration-300 hover:border-amber-500/30 group"
            >
              <div className="text-3xl sm:text-4xl md:text-5xl font-black text-amber-400 mb-1.5 font-mono tracking-tight group-hover:scale-105 transition-transform origin-left">
                {m.value}
              </div>
              <div className="text-sm md:text-base font-bold text-white mb-1">
                {ar ? m.labelAr : m.labelEn}
              </div>
              <div className="text-xs text-stone-400">
                {ar ? m.detailAr : m.detailEn}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
