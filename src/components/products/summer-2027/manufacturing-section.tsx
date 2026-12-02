import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/i18n/language-context";
import { manufacturingJourney } from "@/data/summer-2027-collection";

const STEP_PALETTES = [
  { bg1: "#EAF2EC", bg2: "#D1E3D5", accent: "#16876C" },
  { bg1: "#F4ECE4", bg2: "#E6D7C8", accent: "#A07855" },
  { bg1: "#E8EFF5", bg2: "#D2DFEC", accent: "#4A729A" },
  { bg1: "#F6EBF0", bg2: "#E8D4DE", accent: "#9B5B7E" },
  { bg1: "#F8F4EA", bg2: "#EFE5CE", accent: "#B07D32" },
  { bg1: "#E5F3F4", bg2: "#C9E6E8", accent: "#2D7D82" },
  { bg1: "#F3EDF8", bg2: "#E3D7EC", accent: "#7D5598" },
  { bg1: "#EAF2EC", bg2: "#D1E3D5", accent: "#16876C" },
  { bg1: "#ECEFF4", bg2: "#D8DEE9", accent: "#4C566A" },
  { bg1: "#F4ECE4", bg2: "#E6D7C8", accent: "#C46A28" },
];

function ManufacturingStepIllustration({ step, title }: { step: number; title: string }) {
  const pal = STEP_PALETTES[(step - 1) % STEP_PALETTES.length] ?? STEP_PALETTES[0];
  const a = pal.accent;
  const b = pal.bg2;
  const gradId = `mfg-grad-${step}`;
  const gridId = `mfg-grid-${step}`;

  return (
    <svg
      viewBox="0 0 400 250"
      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={pal.bg1} />
          <stop offset="100%" stopColor={pal.bg2} />
        </linearGradient>
        <pattern id={gridId} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke={a} strokeOpacity="0.06" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="400" height="250" fill={`url(#${gradId})`} />
      <rect width="400" height="250" fill={`url(#${gridId})`} />

      {step === 1 && (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="95" y="135" width="28" height="60" rx="5" fill={b} fillOpacity="0.7" />
          <rect x="142" y="105" width="28" height="90" rx="5" fill={b} fillOpacity="0.7" />
          <rect x="189" y="75" width="28" height="120" rx="5" fill={b} fillOpacity="0.7" />
          <path d="M80 195 H235" />
          <path d="M105 110 L155 82 L205 55" strokeDasharray="5 5" />
          <circle cx="275" cy="115" r="34" fill={b} fillOpacity="0.5" />
          <line x1="300" y1="140" x2="322" y2="162" strokeWidth="4.5" />
        </g>
      )}

      {step === 2 && (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M135 55 L175 72 L162 115 L182 115 L190 195 L110 195 L118 115 L138 115 L125 72 Z"
            fill={b}
            fillOpacity="0.65"
            strokeDasharray="6 4"
          />
          <path d="M138 68 Q150 86 162 68" />
          <rect x="235" y="55" width="26" height="140" rx="4" fill={b} fillOpacity="0.7" />
          <line x1="235" y1="80" x2="246" y2="80" />
          <line x1="235" y1="105" x2="250" y2="105" />
          <line x1="235" y1="130" x2="246" y2="130" />
          <line x1="235" y1="155" x2="250" y2="155" />
          <line x1="235" y1="180" x2="246" y2="180" />
          <path d="M285 180 L308 75 L322 79 L299 184 L286 195 Z" fill={b} fillOpacity="0.6" />
        </g>
      )}

      {step === 3 && (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="135" cy="85" rx="22" ry="34" fill={b} fillOpacity="0.7" />
          <path d="M135 51 H270 A22 34 0 0 1 270 119 H135" fill={b} fillOpacity="0.5" />
          <ellipse cx="135" cy="85" rx="8" ry="13" />
          <path d="M135 119 L115 198 H275 L292 119" fill={b} fillOpacity="0.35" />
          <line x1="155" y1="145" x2="255" y2="145" strokeDasharray="4 4" />
          <line x1="145" y1="172" x2="250" y2="172" strokeDasharray="4 4" />
        </g>
      )}

      {step === 4 && (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="200" cy="42" r="8" fill={b} />
          <path
            d="M170 68 C170 58 230 58 230 68 L220 115 L235 162 L165 162 L180 115 Z"
            fill={b}
            fillOpacity="0.7"
          />
          <line x1="200" y1="50" x2="200" y2="62" />
          <line x1="200" y1="162" x2="200" y2="208" />
          <path d="M168 208 H232" strokeWidth="3.5" />
          <path d="M175 115 Q200 124 225 115" strokeDasharray="4 3" />
          <line x1="150" y1="90" x2="132" y2="90" />
          <line x1="250" y1="90" x2="268" y2="90" />
        </g>
      )}

      {step === 5 && (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="85" y="65" width="230" height="125" rx="10" fill={b} fillOpacity="0.45" />
          <line x1="85" y1="128" x2="315" y2="128" strokeDasharray="8 6" />
          <circle cx="145" cy="100" r="18" fill={b} fillOpacity="0.8" />
          <circle cx="145" cy="156" r="18" fill={b} fillOpacity="0.8" />
          <line x1="161" y1="108" x2="268" y2="148" strokeWidth="3.5" />
          <line x1="161" y1="148" x2="268" y2="108" strokeWidth="3.5" />
          <circle cx="202" cy="128" r="4" fill={a} />
        </g>
      )}

      {step === 6 && (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M105 182 H295 V155 H255 V95 C255 75 240 65 215 65 H135 C120 65 115 75 115 95 V125 H155 V105 H215 V155 H105 Z"
            fill={b}
            fillOpacity="0.65"
          />
          <line x1="135" y1="125" x2="135" y2="152" />
          <line x1="95" y1="196" x2="305" y2="196" strokeDasharray="7 5" />
          <rect x="190" y="45" width="18" height="20" rx="2" fill={b} />
          <circle cx="272" cy="105" r="12" fill={b} />
        </g>
      )}

      {step === 7 && (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="140" cy="125" r="42" fill={b} fillOpacity="0.7" />
          <circle cx="140" cy="125" r="32" />
          <circle cx="131" cy="116" r="4" fill={a} />
          <circle cx="149" cy="116" r="4" fill={a} />
          <circle cx="131" cy="134" r="4" fill={a} />
          <circle cx="149" cy="134" r="4" fill={a} />
          <path d="M225 75 H285 L305 100 V180 H225 Z" fill={b} fillOpacity="0.65" />
          <circle cx="265" cy="95" r="5" />
          <line x1="242" y1="125" x2="288" y2="125" />
          <line x1="242" y1="145" x2="280" y2="145" />
          <line x1="242" y1="162" x2="270" y2="162" />
        </g>
      )}

      {step === 8 && (
        <g fill="none" stroke={a} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M200 45 L270 72 V128 C270 168 238 195 200 210 C162 195 130 168 130 128 V72 Z"
            fill={b}
            fillOpacity="0.7"
          />
          <path d="M170 126 L192 148 L234 102" strokeWidth="4.5" />
        </g>
      )}

      {step === 9 && (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M105 152 H295 L278 108 C270 92 252 84 225 84 H155" fill={b} fillOpacity="0.65" />
          <path d="M105 152 C110 120 135 106 175 106 H276" />
          <path d="M155 84 V68 H245" strokeWidth="3.5" />
          <path d="M145 172 Q155 182 145 194" strokeWidth="2.5" />
          <path d="M195 172 Q205 182 195 194" strokeWidth="2.5" />
          <path d="M245 172 Q255 182 245 194" strokeWidth="2.5" />
        </g>
      )}

      {step === 10 && (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="200,48 295,88 200,128 105,88" fill={b} fillOpacity="0.75" />
          <polygon points="105,88 200,128 200,208 105,168" fill={b} fillOpacity="0.55" />
          <polygon points="295,88 200,128 200,208 295,168" fill={b} fillOpacity="0.4" />
          <line x1="152" y1="68" x2="247" y2="108" strokeWidth="3.5" />
          <rect x="225" y="148" width="38" height="22" rx="3" fill="#ffffff" fillOpacity="0.7" />
        </g>
      )}
    </svg>
  );
}

export function ManufacturingSection() {
  const { language } = useLanguage();
  const ar = language === "AR";

  return (
    <section className="py-16 md:py-24 bg-white dark:bg-stone-950 border-b border-stone-200 dark:border-stone-800">
      <div className="site-container">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/80 px-3.5 py-1 text-xs font-bold tracking-wide text-foreground backdrop-blur-md mb-4">
            <span className="size-1.5 rounded-full bg-brand-orange animate-pulse" />
            <span>{ar ? "دورة الإنتاج والتصنيع الكاملة" : "Manufacturing & Production Pipeline"}</span>
          </div>
          <h2 className="font-head text-3xl sm:text-4xl font-bold text-stone-900 dark:text-white mb-2">
            {ar ? "رحلة تصنيع الموديلات" : "Models Manufacturing Journey"}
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
                {/* Bespoke Inline Vector Design — instant render, zero 404 */}
                <div className="relative aspect-[16/10] overflow-hidden bg-stone-200 dark:bg-stone-800">
                  <ManufacturingStepIllustration
                    step={step.step}
                    title={ar ? step.titleAr : step.titleEn}
                  />
                  <div className="absolute top-2 left-2 rtl:right-2 rtl:left-auto w-7 h-7 rounded-lg bg-brand-green text-white font-mono text-xs font-bold flex items-center justify-center shadow">
                    {step.step}
                  </div>
                </div>

                {/* Step Body */}
                <div className="p-4 sm:p-5">
                  <h3 className="text-sm sm:text-base font-bold text-stone-900 dark:text-white mb-2 leading-snug group-hover:text-brand-green transition-colors">
                    {ar ? step.titleAr : step.titleEn}
                  </h3>
                  <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                    {ar ? step.descriptionAr : step.descriptionEn}
                  </p>
                </div>
              </div>

              {/* Step Footer Badge */}
              <div className="p-4 pt-0">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-brand-green">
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
