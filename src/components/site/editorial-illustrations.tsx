import React from "react";
import {
  WORLD_COUNTRIES,
  WORLD_GRATICULE_PATH,
  projectLatLng,
} from "@/lib/world-map-paths";

interface Palette {
  bg1: string;
  bg2: string;
  accent: string;
}

const PALETTES: Palette[] = [
  { bg1: "#EAF2EC", bg2: "#D1E3D5", accent: "#16876C" },
  { bg1: "#F4ECE4", bg2: "#E6D7C8", accent: "#A07855" },
  { bg1: "#E8EFF5", bg2: "#D2DFEC", accent: "#3B6B9A" },
  { bg1: "#F6EBF0", bg2: "#E8D4DE", accent: "#9B5B7E" },
  { bg1: "#F8F4EA", bg2: "#EFE5CE", accent: "#B07D32" },
  { bg1: "#E5F3F4", bg2: "#C9E6E8", accent: "#2D7D82" },
  { bg1: "#F3EDF8", bg2: "#E3D7EC", accent: "#7D5598" },
  { bg1: "#ECEFF4", bg2: "#D8DEE9", accent: "#4C566A" },
];

function hashString(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function EditorialCanvas({
  id,
  palette,
  title,
  className = "size-full object-cover",
  children,
}: {
  id: string;
  palette: Palette;
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  const safeId = id.replace(/[^a-zA-Z0-9_-]/g, "");
  const gradId = `ed-grad-${safeId}`;
  const gridId = `ed-grid-${safeId}`;

  return (
    <svg
      viewBox="0 0 400 260"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={palette.bg1} />
          <stop offset="100%" stopColor={palette.bg2} />
        </linearGradient>
        <pattern id={gridId} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke={palette.accent} strokeOpacity="0.06" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="400" height="260" fill={`url(#${gradId})`} />
      <rect width="400" height="260" fill={`url(#${gridId})`} />
      {children}
    </svg>
  );
}

// ============================================================================
// 1. APPAREL PRODUCTS ILLUSTRATIONS (11 Bespoke Garment Designs)
// ============================================================================
export function ApparelProductIllustration({
  productId,
  title,
  className = "size-full object-cover transition-transform duration-500 group-hover:scale-105",
}: {
  productId: string;
  title: string;
  className?: string;
}) {
  const paletteMap: Record<string, Palette> = {
    "prod-gar-kid-casual": PALETTES[2],
    "prod-gar-kid-homewear": PALETTES[5],
    "prod-gar-kid-sportswear": PALETTES[0],
    "prod-gar-kid-baby": PALETTES[4],
    "prod-gar-wmn-underwear": PALETTES[3],
    "prod-gar-wmn-homewear": PALETTES[6],
    "prod-gar-wmn-lingerie": PALETTES[1],
    "prod-gar-men-casual": PALETTES[7],
    "prod-gar-men-shirts": PALETTES[2],
    "prod-gar-men-homewear": PALETTES[0],
    "prod-gar-men-sportswear": PALETTES[5],
  };
  const pal = paletteMap[productId] ?? PALETTES[hashString(productId) % PALETTES.length];
  const a = pal.accent;
  const b = pal.bg2;

  return (
    <EditorialCanvas id={`prod-${productId}`} palette={pal} title={title} className={className}>
      {productId === "prod-gar-kid-casual" && (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          {/* Kids Hoodie/Tee + Denim Shorts */}
          <path d="M165 42 L200 56 L235 42 L265 65 L248 102 L234 95 L234 148 H166 V95 L152 102 L135 65 Z" fill={b} fillOpacity="0.7" />
          <path d="M180 50 Q200 68 220 50" />
          <rect x="182" y="102" width="36" height="22" rx="4" strokeDasharray="4 3" />
          <path d="M162 162 H238 L244 222 H210 L200 188 L190 222 H156 Z" fill={b} fillOpacity="0.6" />
          <line x1="200" y1="162" x2="200" y2="184" />
        </g>
      )}

      {productId === "prod-gar-kid-homewear" && (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          {/* Kids Pajama Top & Pants */}
          <path d="M170 40 L200 52 L230 40 L256 62 L242 96 L230 90 L230 138 H170 V90 L158 96 L144 62 Z" fill={b} fillOpacity="0.7" />
          <path d="M184 48 Q200 62 216 48" />
          <circle cx="200" cy="76" r="2.5" fill={a} />
          <circle cx="200" cy="96" r="2.5" fill={a} />
          <path d="M166 150 H234 L240 226 H208 L200 182 L192 226 H160 Z" fill={b} fillOpacity="0.6" />
          <line x1="166" y1="160" x2="234" y2="160" strokeDasharray="4 3" />
        </g>
      )}

      {productId === "prod-gar-kid-sportswear" && (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          {/* Kids Tracksuit Jacket + Joggers */}
          <path d="M172 38 H228 L266 72 L252 108 L234 96 L234 142 H166 V96 L148 108 L134 72 Z" fill={b} fillOpacity="0.7" />
          <line x1="200" y1="42" x2="200" y2="142" />
          <line x1="145" y1="74" x2="164" y2="90" strokeDasharray="3 3" />
          <line x1="255" y1="74" x2="236" y2="90" strokeDasharray="3 3" />
          <path d="M168 154 H232 L236 226 H208 L200 184 L192 226 H164 Z" fill={b} fillOpacity="0.6" />
          <line x1="173" y1="158" x2="169" y2="222" />
          <line x1="227" y1="158" x2="231" y2="222" />
        </g>
      )}

      {productId === "prod-gar-kid-baby" && (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          {/* Baby Onesie / Romper */}
          <path d="M172 48 Q200 66 228 48 L262 72 L246 106 L232 98 L232 158 C232 184 218 202 208 214 H192 C182 202 168 184 168 158 V98 L154 106 L138 72 Z" fill={b} fillOpacity="0.7" />
          <circle cx="200" cy="202" r="2.8" fill={a} />
          <circle cx="190" cy="198" r="2.5" fill={a} />
          <circle cx="210" cy="198" r="2.5" fill={a} />
          <path d="M186 116 C186 106 200 104 200 114 C200 104 214 106 214 116 C214 128 200 136 200 136 C200 136 186 128 186 116 Z" />
        </g>
      )}

      {productId === "prod-gar-wmn-underwear" && (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          {/* Delicate Camisole & Brief Set */}
          <line x1="172" y1="42" x2="172" y2="76" />
          <line x1="228" y1="42" x2="228" y2="76" />
          <path d="M162 76 Q200 96 238 76 L246 154 H154 Z" fill={b} fillOpacity="0.7" />
          <path d="M160 88 Q172 96 184 88 Q196 96 208 88 Q220 96 232 88" strokeWidth="2" />
          <path d="M158 172 H242 C240 198 220 218 200 222 C180 218 160 198 158 172 Z" fill={b} fillOpacity="0.6" />
        </g>
      )}

      {productId === "prod-gar-wmn-homewear" && (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          {/* Women's Tunic & Palazzo Pants */}
          <path d="M172 40 Q200 62 228 40 L256 64 L240 98 L228 92 L236 144 H164 L172 92 L160 98 L144 64 Z" fill={b} fillOpacity="0.7" />
          <path d="M164 156 H236 L252 228 H208 L200 184 L192 228 H148 Z" fill={b} fillOpacity="0.6" />
          <path d="M170 156 Q200 166 230 156" strokeDasharray="4 3" />
        </g>
      )}

      {productId === "prod-gar-wmn-lingerie" && (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          {/* Elegant Flowing Nightgown & Robe */}
          <line x1="178" y1="36" x2="178" y2="68" />
          <line x1="222" y1="36" x2="222" y2="68" />
          <path d="M170 68 Q200 92 230 68 L256 226 Q200 236 144 226 Z" fill={b} fillOpacity="0.7" />
          <path d="M165 112 Q200 124 235 112" strokeDasharray="4 3" />
          <path d="M172 78 Q186 88 200 78 Q214 88 228 78" strokeWidth="2" />
        </g>
      )}

      {productId === "prod-gar-men-casual" && (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          {/* Men's Polo Shirt & Casual Chinos */}
          <path d="M166 40 L200 54 L234 40 L268 64 L252 102 L234 94 L234 146 H166 V94 L148 102 L132 64 Z" fill={b} fillOpacity="0.7" />
          <path d="M180 46 L200 72 L220 46" />
          <line x1="200" y1="72" x2="200" y2="96" />
          <path d="M166 158 H234 L238 228 H208 L200 184 L192 228 H162 Z" fill={b} fillOpacity="0.6" />
        </g>
      )}

      {productId === "prod-gar-men-shirts" && (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          {/* Tailored Classic Formal Shirt */}
          <path d="M166 38 L200 56 L234 38 L278 68 L266 196 L242 192 L240 100 L236 222 H164 L160 100 L158 192 L134 196 L122 68 Z" fill={b} fillOpacity="0.7" />
          <path d="M176 44 L192 70 L200 56 L208 70 L224 44" />
          <line x1="200" y1="56" x2="200" y2="222" />
          <circle cx="200" cy="90" r="2.5" fill={a} />
          <circle cx="200" cy="122" r="2.5" fill={a} />
          <circle cx="200" cy="154" r="2.5" fill={a} />
          <rect x="210" y="96" width="20" height="22" rx="2" />
        </g>
      )}

      {productId === "prod-gar-men-homewear" && (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          {/* Men's Relaxed Loungewear Set */}
          <path d="M166 40 L200 52 L234 40 L264 64 L248 98 L234 92 L234 144 H166 V92 L152 98 L136 64 Z" fill={b} fillOpacity="0.7" />
          <line x1="200" y1="52" x2="200" y2="144" strokeDasharray="5 4" />
          <path d="M164 156 H236 L240 228 H208 L200 184 L192 228 H160 Z" fill={b} fillOpacity="0.6" />
          <path d="M192 156 Q200 170 208 156" />
        </g>
      )}

      {productId === "prod-gar-men-sportswear" && (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          {/* Men's Athletic Zip Jacket & Joggers */}
          <path d="M170 38 H230 L272 70 L260 144 L238 140 L234 94 V144 H166 V94 L162 140 L140 144 L128 70 Z" fill={b} fillOpacity="0.7" />
          <line x1="200" y1="38" x2="200" y2="144" />
          <path d="M166 156 H234 L236 228 H208 L200 184 L192 228 H164 Z" fill={b} fillOpacity="0.6" />
          <line x1="176" y1="90" x2="190" y2="90" />
          <line x1="210" y1="90" x2="224" y2="90" />
        </g>
      )}
    </EditorialCanvas>
  );
}

// ============================================================================
// 2. SERVICES ILLUSTRATIONS (Construction, Environmental, Apparel Services)
// ============================================================================
export function ServiceIllustration({
  serviceId,
  sector,
  title,
  className = "size-full object-cover transition-transform duration-500 group-hover:scale-105",
}: {
  serviceId: string;
  sector: string;
  title: string;
  className?: string;
}) {
  const sectorOffset = sector === "construction" ? 1 : sector === "environmental" ? 0 : 3;
  const pal = PALETTES[(hashString(serviceId) + sectorOffset) % PALETTES.length];
  const a = pal.accent;
  const b = pal.bg2;

  const renderIcon = () => {
    const t = `${serviceId} ${title}`.toLowerCase();
    // --- APPAREL SERVICES ---
    if (serviceId === "srv-app-oem" || serviceId === "srv-app-cm" || (sector === "apparel" && (t.includes("oem") || t.includes("تشغيل") || t.includes("تعاقد") || t.includes("خياط") || t.includes("إنتاج") || t.includes("manufactur") || t.includes("cut")))) {
      return (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M105 186 H295 V158 H255 V98 C255 78 240 68 215 68 H135 C120 68 115 78 115 98 V128 H155 V108 H215 V158 H105 Z" fill={b} fillOpacity="0.7" />
          <line x1="135" y1="128" x2="135" y2="155" />
          <line x1="95" y1="202" x2="305" y2="202" strokeDasharray="7 5" />
          <rect x="190" y="48" width="18" height="20" rx="2" fill={b} />
        </g>
      );
    }
    if (serviceId === "srv-app-odm" || serviceId === "srv-app-design-dev" || (sector === "apparel" && (t.includes("odm") || t.includes("تصميم") || t.includes("باترون") || t.includes("design") || t.includes("pattern")))) {
      return (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M140 54 L178 70 L166 112 L184 112 L192 202 H112 L120 112 L138 112 L126 70 Z" fill={b} fillOpacity="0.7" strokeDasharray="6 4" />
          <rect x="236" y="54" width="26" height="148" rx="4" fill={b} fillOpacity="0.65" />
          <line x1="236" y1="84" x2="250" y2="84" />
          <line x1="236" y1="114" x2="250" y2="114" />
          <line x1="236" y1="144" x2="250" y2="144" />
          <line x1="236" y1="174" x2="250" y2="174" />
          <path d="M286 184 L308 78 L322 82 L300 188 L287 200 Z" fill={b} fillOpacity="0.6" />
        </g>
      );
    }
    if (serviceId === "srv-app-fob" || serviceId === "srv-app-bulk" || (sector === "apparel" && (t.includes("fob") || t.includes("تصدير") || t.includes("جمل") || t.includes("تغليف") || t.includes("export") || t.includes("pack") || t.includes("bulk")))) {
      return (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="200,48 295,88 200,128 105,88" fill={b} fillOpacity="0.75" />
          <polygon points="105,88 200,128 200,210 105,170" fill={b} fillOpacity="0.55" />
          <polygon points="295,88 200,128 200,210 295,170" fill={b} fillOpacity="0.4" />
          <line x1="152" y1="68" x2="247" y2="108" strokeWidth="3.5" />
          <rect x="225" y="150" width="38" height="22" rx="3" fill="#ffffff" fillOpacity="0.7" />
        </g>
      );
    }
    if (serviceId === "srv-app-sampling" || (sector === "apparel" && (t.includes("عين") || t.includes("sampl") || t.includes("proto")))) {
      return (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="200" cy="44" r="8" fill={b} />
          <path d="M168 70 C168 60 232 60 232 70 L220 120 L236 168 H164 L180 120 Z" fill={b} fillOpacity="0.7" />
          <line x1="200" y1="52" x2="200" y2="64" />
          <line x1="200" y1="168" x2="200" y2="216" />
          <path d="M168 216 H232" strokeWidth="3.5" />
          <path d="M174 120 Q200 130 226 120" strokeDasharray="4 3" />
        </g>
      );
    }
    if (serviceId === "srv-app-fabric-dev" || (sector === "apparel" && (t.includes("قماش") || t.includes("أقمش") || t.includes("نسيج") || t.includes("غزل") || t.includes("fabric") || t.includes("textile") || t.includes("dye")))) {
      return (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="135" cy="90" rx="22" ry="34" fill={b} fillOpacity="0.7" />
          <path d="M135 56 H270 A22 34 0 0 1 270 124 H135" fill={b} fillOpacity="0.5" />
          <ellipse cx="135" cy="90" rx="8" ry="13" />
          <path d="M135 124 L115 204 H275 L292 124" fill={b} fillOpacity="0.35" />
          <line x1="155" y1="152" x2="255" y2="152" strokeDasharray="4 4" />
          <line x1="145" y1="178" x2="250" y2="178" strokeDasharray="4 4" />
        </g>
      );
    }
    if (serviceId === "srv-app-brand-advisory" || (sector === "apparel" && (t.includes("علام") || t.includes("مارك") || t.includes("جود") || t.includes("brand") || t.includes("quality") || t.includes("private")))) {
      return (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M145 55 H255 L275 82 V205 H145 Z" fill={b} fillOpacity="0.7" />
          <circle cx="210" cy="82" r="7" />
          <path d="M210 75 L210 38" />
          <polygon points="210,115 217,132 235,132 220,143 226,160 210,150 194,160 200,143 185,132 203,132" fill={b} />
          <line x1="170" y1="182" x2="250" y2="182" />
        </g>
      );
    }

    // --- ENVIRONMENTAL SERVICES ---
    if (serviceId === "srv-env-renewable-energy" || serviceId === "srv-env-waste-to-energy" || (sector === "environmental" && (t.includes("طاق") || t.includes("شمس") || t.includes("رياح") || t.includes("energy") || t.includes("solar") || t.includes("wind")))) {
      return (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          {/* Wind Turbine + Solar Panel */}
          <line x1="145" y1="102" x2="145" y2="210" strokeWidth="3.5" />
          <line x1="120" y1="210" x2="170" y2="210" />
          <circle cx="145" cy="100" r="6" fill={a} />
          <path d="M145 94 L145 46 M150 103 L192 126 M140 103 L98 126" strokeWidth="3.5" />
          <polygon points="215,135 305,135 320,205 200,205" fill={b} fillOpacity="0.7" />
          <line x1="208" y1="170" x2="312" y2="170" />
          <line x1="245" y1="135" x2="240" y2="205" />
          <line x1="275" y1="135" x2="280" y2="205" />
        </g>
      );
    }
    if (serviceId === "srv-env-carbon" || serviceId === "srv-env-biogas" || (sector === "environmental" && (t.includes("كربون") || t.includes("انبعاث") || t.includes("مناخ") || t.includes("carbon") || t.includes("biogas") || t.includes("emission") || t.includes("climate")))) {
      return (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M135 162 H265 C286 162 298 148 298 130 C298 112 284 98 265 98 C259 72 236 56 208 56 C178 56 154 76 150 104 C132 106 118 120 118 138 C118 152 126 162 135 162 Z" fill={b} fillOpacity="0.7" />
          <path d="M200 94 V142 M186 128 L200 144 L214 128" strokeWidth="3.5" />
          <path d="M158 192 Q200 176 242 192" strokeDasharray="5 4" />
        </g>
      );
    }
    if (serviceId === "srv-env-monitoring-lab" || serviceId === "srv-env-biotech" || serviceId === "srv-env-rd" || (sector === "environmental" && (t.includes("معمل") || t.includes("مختبر") || t.includes("رصد") || t.includes("تحليل") || t.includes("مياه") || t.includes("water") || t.includes("lab") || t.includes("bio")))) {
      return (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M175 52 H225 M185 52 V102 L145 190 C140 202 148 212 162 212 H238 C252 212 260 202 255 190 L215 102 V52" fill={b} fillOpacity="0.65" />
          <path d="M162 164 Q200 152 238 164" />
          <circle cx="192" cy="184" r="5" />
          <circle cx="214" cy="178" r="3.5" />
          <circle cx="204" cy="142" r="4" />
        </g>
      );
    }
    if (serviceId === "srv-env-waste-mgmt" || serviceId === "srv-env-industrial-waste" || serviceId === "srv-env-solid-recycling" || (sector === "environmental" && (t.includes("نفاي") || t.includes("مخلف") || t.includes("تدوير") || t.includes("دائر") || t.includes("waste") || t.includes("recycl") || t.includes("circular")))) {
      return (
        <g fill="none" stroke={a} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M200 54 L232 108 H168 Z" fill={b} fillOpacity="0.5" />
          <path d="M150 132 L120 186 H184" />
          <path d="M250 132 L280 186 H216" />
          <path d="M176 186 L200 186" />
          <polyline points="222,94 232,108 216,112" />
          <polyline points="134,174 120,186 134,198" />
          <polyline points="266,174 280,186 266,198" />
        </g>
      );
    }
    if (serviceId === "srv-env-iso-systems" || serviceId === "srv-env-qhse" || (sector === "environmental" && (t.includes("iso") || t.includes("أيزو") || t.includes("سلام") || t.includes("امتثال") || t.includes("أثر") || t.includes("eia") || t.includes("esg") || t.includes("qhse") || t.includes("audit")))) {
      return (
        <g fill="none" stroke={a} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M200 46 L272 74 V130 C272 172 240 200 200 214 C160 200 128 172 128 130 V74 Z" fill={b} fillOpacity="0.7" />
          <path d="M168 130 L192 154 L236 104" strokeWidth="4.5" />
        </g>
      );
    }
    if (serviceId === "srv-env-digital-ehs" || (sector === "environmental" && (t.includes("رقمي") || t.includes("ذكي") || t.includes("تقني") || t.includes("digital") || t.includes("smart") || t.includes("iot") || t.includes("ehs")))) {
      return (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="200" cy="130" r="24" fill={b} fillOpacity="0.7" />
          <circle cx="120" cy="78" r="14" fill={b} fillOpacity="0.6" />
          <circle cx="280" cy="78" r="14" fill={b} fillOpacity="0.6" />
          <circle cx="120" cy="182" r="14" fill={b} fillOpacity="0.6" />
          <circle cx="280" cy="182" r="14" fill={b} fillOpacity="0.6" />
          <line x1="132" y1="86" x2="179" y2="117" />
          <line x1="268" y1="86" x2="221" y2="117" />
          <line x1="132" y1="174" x2="179" y2="143" />
          <line x1="268" y1="174" x2="221" y2="143" />
        </g>
      );
    }
    if (sector === "environmental") {
      // EIA, ESG, SDGs, Environmental Economics -> Leaf + Globe/Balance
      return (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="200" cy="130" r="72" fill={b} fillOpacity="0.55" />
          <path d="M165 165 C165 110 205 84 244 84 C244 128 218 165 165 165 Z" fill={b} fillOpacity="0.85" />
          <path d="M165 165 Q204 128 232 98" />
        </g>
      );
    }

    // --- CONSTRUCTION SERVICES ---
    if (serviceId === "srv-cns-medical" || t.includes("طبي") || t.includes("مستشف") || t.includes("صح") || t.includes("medical") || t.includes("hospital") || t.includes("health")) {
      return (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="125" y="54" width="150" height="156" rx="10" fill={b} fillOpacity="0.65" />
          <path d="M188 92 H212 V114 H234 V138 H212 V160 H188 V138 H166 V114 H188 Z" fill="#ffffff" fillOpacity="0.7" />
          <line x1="100" y1="210" x2="300" y2="210" />
        </g>
      );
    }
    if (serviceId === "srv-cns-oilgas" || t.includes("بترول") || t.includes("غاز") || t.includes("نفط") || t.includes("oil") || t.includes("gas") || t.includes("petro")) {
      return (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M145 208 L168 58 H192 L215 208 Z" fill={b} fillOpacity="0.7" />
          <line x1="158" y1="120" x2="202" y2="120" />
          <line x1="152" y1="164" x2="208" y2="164" />
          <rect x="236" y="106" width="54" height="102" rx="6" fill={b} fillOpacity="0.6" />
          <path d="M210 156 H236" />
          <line x1="100" y1="208" x2="310" y2="208" />
        </g>
      );
    }
    if (serviceId === "srv-cns-mep" || t.includes("ميكانيك") || t.includes("كهرب") || t.includes("mep") || t.includes("electro") || t.includes("hvac")) {
      return (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="165" cy="130" r="38" fill={b} fillOpacity="0.65" />
          <circle cx="165" cy="130" r="14" />
          <path d="M242 62 L216 132 H248 L226 202 L276 116 H244 Z" fill={b} fillOpacity="0.75" />
        </g>
      );
    }
    if (serviceId === "srv-cns-infrastructure" || t.includes("بنية") || t.includes("طرق") || t.includes("كبار") || t.includes("مرافق") || t.includes("infra") || t.includes("road") || t.includes("bridge")) {
      return (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M95 162 H305" strokeWidth="3.5" />
          <path d="M115 162 Q158 94 200 162 Q242 94 285 162" fill={b} fillOpacity="0.6" />
          <line x1="158" y1="162" x2="158" y2="206" strokeWidth="4" />
          <line x1="242" y1="162" x2="242" y2="206" strokeWidth="4" />
          <line x1="95" y1="206" x2="305" y2="206" strokeDasharray="6 4" />
        </g>
      );
    }
    if (serviceId === "srv-cns-industrial" || t.includes("صناع") || t.includes("مصان") || t.includes("مخاز") || t.includes("لوجست") || t.includes("industrial") || t.includes("factory") || t.includes("warehouse")) {
      return (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M98 206 V116 L154 88 V116 L210 88 V116 L266 88 V206 Z" fill={b} fillOpacity="0.7" />
          <rect x="266" y="64" width="26" height="142" fill={b} fillOpacity="0.55" />
          <rect x="128" y="152" width="32" height="54" />
          <rect x="184" y="152" width="32" height="54" />
        </g>
      );
    }
    if (serviceId === "srv-cns-finishing" || t.includes("تشطيب") || t.includes("ديكور") || t.includes("داخلي") || t.includes("finish") || t.includes("interior") || t.includes("fit-out")) {
      return (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M120 206 V108 C120 68 156 48 200 48 C244 48 280 68 280 108 V206 Z" fill={b} fillOpacity="0.6" />
          <line x1="200" y1="48" x2="200" y2="108" />
          <path d="M174 128 H226 L216 108 H184 Z" fill={b} />
          <rect x="148" y="168" width="104" height="38" rx="6" fill={b} fillOpacity="0.75" />
        </g>
      );
    }
    if (serviceId === "srv-cns-architectural" || serviceId === "srv-cns-structural" || t.includes("معمار") || t.includes("إنشائ") || t.includes("تصميم") || t.includes("خرسان") || t.includes("arch") || t.includes("struct")) {
      return (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="200,48 290,94 290,186 200,218 110,186 110,94" fill={b} fillOpacity="0.6" />
          <line x1="200" y1="48" x2="200" y2="218" />
          <line x1="110" y1="94" x2="200" y2="132" />
          <line x1="290" y1="94" x2="200" y2="132" />
          <line x1="110" y1="140" x2="200" y2="175" strokeDasharray="4 4" />
          <line x1="290" y1="140" x2="200" y2="175" strokeDasharray="4 4" />
        </g>
      );
    }
    // General Contracting, Civil, Commercial, Residential -> Twin Architectural Towers + Crane
    return (
      <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <rect x="115" y="76" width="72" height="132" rx="4" fill={b} fillOpacity="0.7" />
        <rect x="205" y="48" width="80" height="160" rx="4" fill={b} fillOpacity="0.55" />
        <line x1="132" y1="102" x2="170" y2="102" />
        <line x1="132" y1="126" x2="170" y2="126" />
        <line x1="132" y1="150" x2="170" y2="150" />
        <line x1="132" y1="174" x2="170" y2="174" />
        <line x1="224" y1="78" x2="266" y2="78" />
        <line x1="224" y1="104" x2="266" y2="104" />
        <line x1="224" y1="130" x2="266" y2="130" />
        <line x1="224" y1="156" x2="266" y2="156" />
        <line x1="95" y1="208" x2="305" y2="208" strokeWidth="3.5" />
      </g>
    );
  };

  return (
    <EditorialCanvas id={`srv-${serviceId}`} palette={pal} title={title} className={className}>
      {renderIcon()}
    </EditorialCanvas>
  );
}

// ============================================================================
// 3. NEWS ARTICLE ILLUSTRATIONS (Matched to Article Title & Sector)
// ============================================================================
export function NewsIllustration({
  slug,
  category,
  title,
  className = "size-full object-cover transition-transform duration-500 group-hover:scale-105",
}: {
  slug: string;
  category: string;
  title: string;
  className?: string;
}) {
  const pal = PALETTES[hashString(slug) % PALETTES.length];
  const a = pal.accent;
  const b = pal.bg2;
  const t = title.toLowerCase();

  const renderTopic = () => {
    if (
      category === "garment" ||
      t.includes("ملابس") ||
      t.includes("نسيج") ||
      t.includes("غزل") ||
      t.includes("أزياء") ||
      t.includes("garment") ||
      t.includes("textile") ||
      t.includes("apparel") ||
      t.includes("fashion")
    ) {
      return (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M160 54 L200 70 L240 54 L276 82 L258 122 L240 112 L240 206 H160 V112 L142 122 L124 82 Z" fill={b} fillOpacity="0.7" />
          <path d="M180 62 Q200 82 220 62" />
          <line x1="160" y1="176" x2="240" y2="176" strokeDasharray="5 4" />
        </g>
      );
    }

    if (
      category === "food" ||
      t.includes("عسل") ||
      t.includes("تمور") ||
      t.includes("زيت") ||
      t.includes("غذائ") ||
      t.includes("زراع") ||
      t.includes("food") ||
      t.includes("honey") ||
      t.includes("dates") ||
      t.includes("olive") ||
      t.includes("agri")
    ) {
      return (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M200 206 V78" />
          <path d="M200 176 C168 176 146 154 146 126 C174 126 200 148 200 176 Z" fill={b} fillOpacity="0.7" />
          <path d="M200 144 C232 144 254 122 254 94 C226 94 200 116 200 144 Z" fill={b} fillOpacity="0.7" />
          <path d="M200 110 C174 110 158 92 158 68 C182 68 200 86 200 110 Z" fill={b} fillOpacity="0.6" />
          <path d="M135 206 H265" strokeWidth="3.5" />
        </g>
      );
    }

    if (
      category === "environmental" ||
      t.includes("بيئ") ||
      t.includes("استدام") ||
      t.includes("طاق") ||
      t.includes("مياه") ||
      t.includes("كربون") ||
      t.includes("environment") ||
      t.includes("sustain") ||
      t.includes("green") ||
      t.includes("energy") ||
      t.includes("water")
    ) {
      return (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="200" cy="130" r="70" fill={b} fillOpacity="0.55" />
          <path d="M164 166 C164 112 206 84 246 84 C246 128 218 166 164 166 Z" fill={b} fillOpacity="0.85" />
          <path d="M164 166 Q204 128 234 98" />
        </g>
      );
    }

    if (
      category === "construction" ||
      t.includes("مقاولات") ||
      t.includes("عقار") ||
      t.includes("إنشاء") ||
      t.includes("بنية") ||
      t.includes("construction") ||
      t.includes("real estate") ||
      t.includes("urban") ||
      t.includes("infrastructure")
    ) {
      return (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="118" y="80" width="70" height="128" rx="4" fill={b} fillOpacity="0.7" />
          <rect x="206" y="52" width="78" height="156" rx="4" fill={b} fillOpacity="0.55" />
          <line x1="134" y1="108" x2="172" y2="108" />
          <line x1="134" y1="136" x2="172" y2="136" />
          <line x1="134" y1="164" x2="172" y2="164" />
          <line x1="224" y1="84" x2="266" y2="84" />
          <line x1="224" y1="114" x2="266" y2="114" />
          <line x1="224" y1="144" x2="266" y2="144" />
          <line x1="95" y1="208" x2="305" y2="208" strokeWidth="3.5" />
        </g>
      );
    }

    if (
      category === "heritage" ||
      t.includes("تراث") ||
      t.includes("بحث") ||
      t.includes("تعليم") ||
      t.includes("heritage") ||
      t.includes("research") ||
      t.includes("archive")
    ) {
      return (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M115 74 C145 64 175 68 200 84 C225 68 255 64 285 74 V196 C255 186 225 190 200 206 C175 190 145 186 115 196 Z" fill={b} fillOpacity="0.65" />
          <line x1="200" y1="84" x2="200" y2="206" />
          <line x1="136" y1="106" x2="178" y2="112" />
          <line x1="136" y1="134" x2="178" y2="140" />
          <line x1="222" y1="112" x2="264" y2="106" />
          <line x1="222" y1="140" x2="264" y2="134" />
        </g>
      );
    }

    if (
      category === "exhibitions" ||
      t.includes("معرض") ||
      t.includes("ملتقى") ||
      t.includes("مؤتمر") ||
      t.includes("expo") ||
      t.includes("exhibition") ||
      t.includes("fair") ||
      t.includes("summit")
    ) {
      return (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M105 110 L200 54 L295 110 Z" fill={b} fillOpacity="0.7" />
          <rect x="122" y="110" width="156" height="96" fill={b} fillOpacity="0.45" />
          <line x1="160" y1="110" x2="160" y2="206" />
          <line x1="200" y1="110" x2="200" y2="206" />
          <line x1="240" y1="110" x2="240" y2="206" />
          <line x1="95" y1="206" x2="305" y2="206" strokeWidth="3.5" />
        </g>
      );
    }

    if (
      category === "insights" ||
      t.includes("سوق") ||
      t.includes("تصدير") ||
      t.includes("اقتصاد") ||
      t.includes("استثمار") ||
      t.includes("market") ||
      t.includes("export") ||
      t.includes("trade") ||
      t.includes("economic")
    ) {
      return (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="115" y="146" width="32" height="58" rx="5" fill={b} fillOpacity="0.7" />
          <rect x="166" y="114" width="32" height="90" rx="5" fill={b} fillOpacity="0.7" />
          <rect x="217" y="80" width="32" height="124" rx="5" fill={b} fillOpacity="0.7" />
          <path d="M98 204 H285" strokeWidth="3.5" />
          <path d="M126 118 L182 86 L252 54" strokeDasharray="5 4" />
          <polyline points="238,52 254,54 248,68" />
        </g>
      );
    }

    // Corporate & Global Group Milestones -> Globe + Architectural Pillars
    return (
      <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="200" cy="130" r="68" fill={b} fillOpacity="0.6" />
        <ellipse cx="200" cy="130" rx="34" ry="68" />
        <line x1="132" y1="130" x2="268" y2="130" />
        <path d="M144 96 Q200 110 256 96" />
        <path d="M144 164 Q200 150 256 164" />
      </g>
    );
  };

  return (
    <EditorialCanvas id={`news-${slug}`} palette={pal} title={title} className={className}>
      {renderTopic()}
    </EditorialCanvas>
  );
}

// ============================================================================
// 5. GLOBAL MARKETS HERO & SECTOR ILLUSTRATIONS (Wide Editorial Banners)
// ============================================================================
export function GlobalMarketsHeroIllustration({
  title = "Global Markets",
  className = "absolute inset-0 size-full object-cover pointer-events-none select-none",
}: {
  title?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 1200 460"
      preserveAspectRatio="xMidYMid slice"
      className={`${className} rtl:-scale-x-100`}
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id="gm-hero-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F4FBF8" />
          <stop offset="52%" stopColor="#ECF6F1" />
          <stop offset="100%" stopColor="#FDF6EE" />
        </linearGradient>
        <pattern id="gm-hero-grid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#16876C" strokeOpacity="0.09" strokeWidth="1" />
        </pattern>
        <radialGradient id="gm-hero-glow-g" cx="20%" cy="30%" r="48%">
          <stop offset="0%" stopColor="#16876C" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#16876C" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="gm-hero-glow-o" cx="84%" cy="68%" r="46%">
          <stop offset="0%" stopColor="#E68A1E" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#E68A1E" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1200" height="460" fill="url(#gm-hero-bg)" />
      <rect width="1200" height="460" fill="url(#gm-hero-grid)" />
      <rect width="1200" height="460" fill="url(#gm-hero-glow-g)" />
      <rect width="1200" height="460" fill="url(#gm-hero-glow-o)" />

      {/* Global Markets Composition (clean text zone on start side; analytics + globe on opposite side) */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* Subtle full-width baseline */}
        <line x1="60" y1="386" x2="1140" y2="386" stroke="#16876C" strokeOpacity="0.35" strokeWidth="2.4" />

        {/* Analytics Bars & Rising Trend Arrow (opposite text side) */}
        <g stroke="#16876C" strokeOpacity="0.48" strokeWidth="2">
          <rect x="612" y="316" width="28" height="70" rx="5" fill="#16876C" fillOpacity="0.12" />
          <rect x="652" y="280" width="28" height="106" rx="5" fill="#16876C" fillOpacity="0.16" />
          <rect x="692" y="242" width="28" height="144" rx="5" fill="#16876C" fillOpacity="0.20" />
          <rect x="732" y="198" width="28" height="188" rx="5" fill="#E68A1E" fillOpacity="0.16" stroke="#E68A1E" strokeOpacity="0.62" />
          <path d="M626 294 L666 258 L706 220 L746 168" stroke="#E68A1E" strokeOpacity="0.78" strokeWidth="2.6" />
          <polyline points="732,168 746,168 746,182" stroke="#E68A1E" strokeOpacity="0.78" strokeWidth="2.6" />
        </g>

        {/* Connecting Trade Route Arcs */}
        <path d="M746 168 Q836 104 940 164" stroke="#E68A1E" strokeOpacity="0.6" strokeWidth="2" strokeDasharray="6 6" />
        <path d="M760 278 Q852 332 958 268" stroke="#16876C" strokeOpacity="0.48" strokeWidth="1.8" strokeDasharray="6 6" />

        {/* Wireframe Globe & Strategic Market Nodes */}
        <g stroke="#16876C" strokeOpacity="0.52" strokeWidth="2">
          <circle cx="956" cy="222" r="134" fill="#16876C" fillOpacity="0.09" />
          <ellipse cx="956" cy="222" rx="66" ry="134" />
          <ellipse cx="956" cy="222" rx="110" ry="134" strokeOpacity="0.32" />
          <line x1="822" y1="222" x2="1090" y2="222" />
          <path d="M840 158 Q956 186 1072 158" />
          <path d="M840 286 Q956 258 1072 286" />
        </g>

        {/* Strategic Market Nodes */}
        <g>
          <circle cx="940" cy="164" r="6" fill="#E68A1E" />
          <circle cx="940" cy="164" r="14" stroke="#E68A1E" strokeOpacity="0.45" strokeWidth="1.6" />
          <circle cx="1018" cy="192" r="5" fill="#16876C" />
          <circle cx="1018" cy="192" r="11" stroke="#16876C" strokeOpacity="0.35" strokeWidth="1.5" />
          <circle cx="900" cy="264" r="5" fill="#16876C" />
          <circle cx="1076" cy="222" r="5" fill="#E68A1E" />
        </g>

        {/* Architectural Corner Registration Marks */}
        <g stroke="#16876C" strokeOpacity="0.28" strokeWidth="1.8">
          <path d="M36 68 V36 H68" />
          <path d="M1164 68 V36 H1132" />
          <path d="M36 392 V424 H68" />
          <path d="M1164 392 V424 H1132" />
        </g>
      </g>
    </svg>
  );
}

export function GlobalMarketSectorIllustration({
  sectorId,
  title,
  className = "size-full object-cover transition-transform duration-700 group-hover:scale-105",
}: {
  sectorId: "construction" | "environmental" | "garment" | "food";
  title: string;
  className?: string;
}) {
  const paletteMap: Record<"construction" | "environmental" | "garment" | "food", Palette> = {
    construction: { bg1: "#F5EFE7", bg2: "#E7D9C8", accent: "#8C6239" },
    environmental: { bg1: "#EAF4EE", bg2: "#CFE5D8", accent: "#16876C" },
    garment: { bg1: "#EBF1F7", bg2: "#D3E1EF", accent: "#2F5E8E" },
    food: { bg1: "#F9F4E8", bg2: "#EFE3C6", accent: "#A37224" },
  };
  const pal = paletteMap[sectorId];
  const a = pal.accent;
  const b = pal.bg2;
  const gradId = `gm-sec-grad-${sectorId}`;
  const gridId = `gm-sec-grid-${sectorId}`;

  return (
    <svg
      viewBox="0 0 960 300"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={pal.bg1} />
          <stop offset="100%" stopColor={pal.bg2} />
        </linearGradient>
        <pattern id={gridId} width="22" height="22" patternUnits="userSpaceOnUse">
          <path d="M 22 0 L 0 0 0 22" fill="none" stroke={a} strokeOpacity="0.07" strokeWidth="1" />
        </pattern>
      </defs>

      <rect width="960" height="300" fill={`url(#${gradId})`} />
      <rect width="960" height="300" fill={`url(#${gridId})`} />

      {/* 1. CONSTRUCTION & REAL ESTATE DEVELOPMENT */}
      {sectorId === "construction" && (
        <g fill="none" stroke={a} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Subtle architectural sun/blueprint arc */}
          <circle cx="480" cy="140" r="112" strokeOpacity="0.14" strokeDasharray="6 6" />
          {/* Ground datum line */}
          <line x1="110" y1="226" x2="850" y2="226" strokeWidth="3.2" />

          {/* Left: Residential & Commercial Skyline */}
          <rect x="170" y="122" width="76" height="104" rx="4" fill={b} fillOpacity="0.72" />
          <line x1="186" y1="142" x2="230" y2="142" />
          <line x1="186" y1="164" x2="230" y2="164" />
          <line x1="186" y1="186" x2="230" y2="186" />
          <line x1="186" y1="208" x2="230" y2="208" />

          {/* Center-Left: Stepped Modern High-Rise Tower */}
          <path d="M268 226 V74 H316 V54 H348 V74 H374 V226 Z" fill={b} fillOpacity="0.82" />
          <line x1="332" y1="54" x2="332" y2="30" />
          <line x1="286" y1="98" x2="356" y2="98" />
          <line x1="286" y1="122" x2="356" y2="122" />
          <line x1="286" y1="146" x2="356" y2="146" />
          <line x1="286" y1="170" x2="356" y2="170" />
          <line x1="286" y1="194" x2="356" y2="194" />

          {/* Center: Infrastructure Bridge / Urban Arch */}
          <path d="M396 196 H564" strokeWidth="3" />
          <path d="M406 226 Q442 184 478 226" fill={b} fillOpacity="0.45" />
          <path d="M482 226 Q518 184 554 226" fill={b} fillOpacity="0.45" />

          {/* Center-Right: Tower Crane & Lifting Beam */}
          <rect x="606" y="64" width="22" height="162" fill={b} fillOpacity="0.55" />
          <line x1="606" y1="96" x2="628" y2="118" strokeWidth="1.8" />
          <line x1="628" y1="96" x2="606" y2="118" strokeWidth="1.8" />
          <line x1="606" y1="138" x2="628" y2="160" strokeWidth="1.8" />
          <line x1="628" y1="138" x2="606" y2="160" strokeWidth="1.8" />
          <line x1="606" y1="180" x2="628" y2="202" strokeWidth="1.8" />
          <line x1="628" y1="180" x2="606" y2="202" strokeWidth="1.8" />
          {/* Crane Jib & Counterweight */}
          <path d="M558 64 H752 L617 34 Z" fill={b} fillOpacity="0.5" />
          <rect x="560" y="64" width="24" height="14" rx="2" fill={a} fillOpacity="0.25" />
          {/* Crane Hook & Structural Beam */}
          <line x1="714" y1="64" x2="714" y2="118" strokeDasharray="4 4" />
          <path d="M708 118 Q714 130 720 118" />
          <rect x="684" y="130" width="60" height="14" rx="2" fill={b} fillOpacity="0.85" />

          {/* Right: Master-Planned Villa / Compound Silhouette */}
          <path d="M674 226 V168 H794 V226" fill={b} fillOpacity="0.65" />
          <path d="M664 168 L734 142 L804 168" />
          <rect x="716" y="188" width="36" height="38" rx="2" />
          <rect x="688" y="184" width="18" height="18" rx="2" />
          <rect x="762" y="184" width="18" height="18" rx="2" />

          {/* Architectural Blueprint Dimension Marks */}
          <g strokeOpacity="0.45" strokeWidth="1.5">
            <line x1="170" y1="98" x2="246" y2="98" strokeDasharray="3 3" />
            <line x1="170" y1="92" x2="170" y2="104" />
            <line x1="246" y1="92" x2="246" y2="104" />
          </g>
        </g>
      )}

      {/* 2. SUSTAINABILITY & ENVIRONMENT */}
      {sectorId === "environmental" && (
        <g fill="none" stroke={a} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Rolling Ecological Hills */}
          <path d="M100 226 Q280 172 480 210 T860 226" fill={b} fillOpacity="0.5" />
          <line x1="100" y1="226" x2="860" y2="226" strokeWidth="3.2" />

          {/* Left: Clean Sun & Solar Panel Array */}
          <circle cx="215" cy="78" r="22" fill={b} fillOpacity="0.8" />
          <g strokeWidth="2.2">
            <line x1="215" y1="42" x2="215" y2="50" />
            <line x1="215" y1="106" x2="215" y2="114" />
            <line x1="179" y1="78" x2="187" y2="78" />
            <line x1="243" y1="78" x2="251" y2="78" />
            <line x1="190" y1="53" x2="196" y2="59" />
            <line x1="234" y1="97" x2="240" y2="103" />
            <line x1="240" y1="53" x2="234" y2="59" />
            <line x1="196" y1="97" x2="190" y2="103" />
          </g>
          <polygon points="168,194 282,194 264,138 186,138" fill={b} fillOpacity="0.82" />
          <line x1="225" y1="138" x2="225" y2="194" strokeWidth="2" />
          <line x1="202" y1="138" x2="194" y2="194" strokeWidth="2" />
          <line x1="248" y1="138" x2="256" y2="194" strokeWidth="2" />
          <line x1="177" y1="166" x2="273" y2="166" strokeWidth="2" />
          <line x1="225" y1="194" x2="225" y2="226" />
          <line x1="202" y1="226" x2="248" y2="226" />

          {/* Center: Circular Economy Ring + Leaf Emblem */}
          <circle cx="480" cy="128" r="76" strokeDasharray="10 7" strokeOpacity="0.5" />
          <path d="M430 164 C430 104 476 74 528 74 C528 124 494 164 430 164 Z" fill={b} fillOpacity="0.88" />
          <path d="M430 164 Q474 122 514 88" />
          <path d="M460 134 L486 130" strokeWidth="2" />
          <path d="M478 116 L474 96" strokeWidth="2" />
          {/* Circular arrows around emblem */}
          <polyline points="546,96 555,112 538,112" strokeWidth="2.4" />
          <polyline points="414,160 405,144 422,144" strokeWidth="2.4" />

          {/* Right: Wind Turbines & Water Treatment Waves */}
          <line x1="686" y1="96" x2="686" y2="226" strokeWidth="3.2" />
          <circle cx="686" cy="96" r="6" fill={a} />
          <path d="M686 90 L680 42 L692 90" fill={b} fillOpacity="0.8" />
          <path d="M691 99 L734 122 L684 103" fill={b} fillOpacity="0.8" />
          <path d="M681 99 L642 124 L688 103" fill={b} fillOpacity="0.8" />

          <line x1="774" y1="126" x2="774" y2="226" strokeWidth="2.6" />
          <circle cx="774" cy="126" r="4.5" fill={a} />
          <path d="M774 121 L769 86 L779 121" fill={b} fillOpacity="0.8" />
          <path d="M778 128 L808 144 L773 131" fill={b} fillOpacity="0.8" />
          <path d="M770 128 L742 146 L775 131" fill={b} fillOpacity="0.8" />

          {/* Clean Water Droplet */}
          <path d="M352 104 C352 104 374 134 374 150 A22 22 0 1 1 330 150 C330 134 352 104 352 104 Z" fill={b} fillOpacity="0.78" />
          <path d="M342 152 Q346 162 356 162" strokeWidth="2" />
        </g>
      )}

      {/* 3. APPAREL & TEXTILES */}
      {sectorId === "garment" && (
        <g fill="none" stroke={a} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Flowing Stitched Seam Line Across Banner */}
          <path d="M110 212 Q290 184 480 210 T850 198" strokeDasharray="7 6" strokeOpacity="0.5" strokeWidth="2" />

          {/* Left: Yarn Cone & Thread Spools */}
          <path d="M188 198 L206 94 H238 L256 198 Z" fill={b} fillOpacity="0.82" />
          <ellipse cx="222" cy="94" rx="16" ry="5" fill={b} />
          <ellipse cx="222" cy="198" rx="34" ry="8" fill={b} />
          <path d="M196 122 Q222 132 248 122" strokeWidth="2" />
          <path d="M192 146 Q222 156 252 146" strokeWidth="2" />
          <path d="M189 170 Q222 180 255 170" strokeWidth="2" />
          {/* Tailor Shears Accent */}
          <circle cx="304" cy="176" r="12" fill={b} fillOpacity="0.6" />
          <circle cx="332" cy="186" r="12" fill={b} fillOpacity="0.6" />
          <line x1="312" y1="166" x2="356" y2="110" />
          <line x1="322" y1="178" x2="358" y2="128" />

          {/* Center: Signature Tailored Garment (Matches /products Editorial Style) */}
          {/* Hanger */}
          <path d="M480 42 A10 10 0 1 1 488 52 L480 60 L432 82 H528 L480 60" strokeWidth="2.5" />
          {/* Tailored Jacket / Shirt Silhouette */}
          <path
            d="M436 82 L480 96 L524 82 L566 110 L552 198 L528 194 L524 132 L520 218 H440 L436 132 L432 194 L408 198 L394 110 Z"
            fill={b}
            fillOpacity="0.85"
          />
          <path d="M454 88 L472 118 L480 96 L488 118 L506 88" />
          <line x1="480" y1="96" x2="480" y2="218" />
          <circle cx="480" cy="136" r="2.8" fill={a} />
          <circle cx="480" cy="162" r="2.8" fill={a} />
          <circle cx="480" cy="188" r="2.8" fill={a} />
          <rect x="492" y="138" width="20" height="22" rx="2.5" />

          {/* Right: Rolled Fabric Bolt & Export Tag */}
          <ellipse cx="672" cy="136" rx="22" ry="44" fill={b} fillOpacity="0.85" />
          <ellipse cx="672" cy="136" rx="9" ry="18" />
          <path d="M672 92 H772 C784 92 794 112 794 136 C794 160 784 180 772 180 H672" fill={b} fillOpacity="0.6" />
          <path d="M708 180 V214 L732 204 L756 214 V180" fill={b} fillOpacity="0.75" />
          {/* Quality Tag */}
          <rect x="614" y="66" width="54" height="30" rx="6" fill={b} fillOpacity="0.8" />
          <circle cx="626" cy="81" r="3" fill={a} />
          <line x1="636" y1="77" x2="658" y2="77" strokeWidth="2" />
          <line x1="636" y1="86" x2="652" y2="86" strokeWidth="2" />
        </g>
      )}

      {/* 4. NATURAL PRODUCTS & FOOD */}
      {sectorId === "food" && (
        <g fill="none" stroke={a} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
          <line x1="110" y1="226" x2="850" y2="226" strokeWidth="3.2" />

          {/* Left: Palm Dates & Wheat Stalks */}
          <path d="M210 226 Q216 146 244 82" strokeWidth="3" />
          <path d="M244 82 Q204 66 170 86" />
          <path d="M244 82 Q212 88 186 116" />
          <path d="M244 82 Q278 66 312 88" />
          <path d="M244 82 Q272 92 296 122" />
          {/* Date Clusters */}
          <ellipse cx="222" cy="126" rx="8" ry="12" fill={b} fillOpacity="0.85" />
          <ellipse cx="238" cy="134" rx="8" ry="12" fill={b} fillOpacity="0.85" />
          <ellipse cx="228" cy="148" rx="8" ry="12" fill={b} fillOpacity="0.85" />
          <ellipse cx="258" cy="128" rx="8" ry="12" fill={b} fillOpacity="0.85" />

          {/* Center: Natural Honey Jar + Honeycomb Hexagons */}
          <g strokeOpacity="0.45" strokeWidth="2">
            <polygon points="402,88 422,76 442,88 442,110 422,122 402,110" fill={b} fillOpacity="0.6" />
            <polygon points="442,88 462,76 482,88 482,110 462,122 442,110" fill={b} fillOpacity="0.45" />
            <polygon points="422,122 442,110 462,122 462,144 442,156 422,144" fill={b} fillOpacity="0.6" />
          </g>
          {/* Honey Jar */}
          <rect x="448" y="96" width="64" height="16" rx="5" fill={b} fillOpacity="0.9" />
          <path d="M454 112 H506 C520 124 524 146 524 176 C524 204 514 226 498 226 H462 C446 226 436 204 436 176 C436 146 440 124 454 112 Z" fill={b} fillOpacity="0.85" />
          <rect x="454" y="148" width="52" height="38" rx="4" fill={pal.bg1} fillOpacity="0.85" />
          <path d="M466 164 Q480 156 494 164" strokeWidth="2" />
          <path d="M468 174 H492" strokeWidth="2" />
          {/* Honey Dipper */}
          <line x1="538" y1="108" x2="572" y2="74" strokeWidth="2.6" />
          <ellipse cx="534" cy="112" rx="12" ry="8" transform="rotate(-45 534 112)" fill={b} fillOpacity="0.9" />

          {/* Right: Extra Virgin Olive Oil Bottle & Olive Branch */}
          <rect x="668" y="64" width="22" height="14" rx="3" fill={b} />
          <path d="M671 78 V104 L650 132 V216 C650 222 654 226 660 226 H698 C704 226 708 222 708 216 V132 L687 104 V78 Z" fill={b} fillOpacity="0.82" />
          <rect x="658" y="150" width="42" height="44" rx="4" fill={pal.bg1} fillOpacity="0.85" />
          <circle cx="679" cy="172" r="9" />
          {/* Olive Branch & Olives */}
          <path d="M730 202 Q768 156 806 110" />
          <path d="M754 174 C736 164 734 146 748 136 C762 146 764 164 754 174 Z" fill={b} fillOpacity="0.8" />
          <path d="M780 144 C766 132 768 114 784 108 C794 120 792 136 780 144 Z" fill={b} fillOpacity="0.8" />
          <ellipse cx="776" cy="176" rx="10" ry="13" fill={b} fillOpacity="0.9" />
          <ellipse cx="798" cy="158" rx="9" ry="12" fill={b} fillOpacity="0.9" />
        </g>
      )}
    </svg>
  );
}

// ============================================================================
// 6. FOOD & NATURAL PRODUCTS ILLUSTRATIONS (9 Bespoke Categories — Matches /products)
// ============================================================================
export function FoodProductIllustration({
  categoryKey,
  title,
  className = "size-full object-cover transition-transform duration-500 group-hover:scale-105",
}: {
  categoryKey: string;
  title: string;
  className?: string;
}) {
  const k = `${categoryKey} ${title}`.toLowerCase();

  let kind: "dates" | "honey" | "olive-oil" | "olives" | "spices" | "seasonings" | "soups" | "herbs" | "juices" = "dates";
  if (k.includes("honey") || k.includes("عسل") || k.includes("نحل")) kind = "honey";
  else if (k.includes("olive-oil") || k.includes("olive oil") || k.includes("زيت الزيتون") || k.includes("زيت زيتون")) kind = "olive-oil";
  else if (k.includes("olive") || k.includes("زيتون")) kind = "olives";
  else if (k.includes("soup") || k.includes("شورب") || k.includes("حساء")) kind = "soups";
  else if (k.includes("seasoning") || k.includes("خلط") || k.includes("تتبيل")) kind = "seasonings";
  else if (k.includes("spice") || k.includes("توابل") || k.includes("بهار")) kind = "spices";
  else if (k.includes("herb") || k.includes("أعشاب") || k.includes("عطر") || k.includes("botanical")) kind = "herbs";
  else if (k.includes("juice") || k.includes("عصير") || k.includes("عصائر") || k.includes("مساحيق") || k.includes("powder")) kind = "juices";
  else kind = "dates";

  const paletteMap: Record<typeof kind, Palette> = {
    dates: { bg1: "#F5ECE3", bg2: "#E6D4C2", accent: "#8C5A2B" },
    honey: { bg1: "#F9F3E3", bg2: "#F0DFB8", accent: "#B07D24" },
    "olive-oil": { bg1: "#EFF4E8", bg2: "#DBE6CB", accent: "#5C7A33" },
    olives: { bg1: "#EAF2EC", bg2: "#D1E3D5", accent: "#16876C" },
    spices: { bg1: "#F6ECE8", bg2: "#E8D2C8", accent: "#9E4B35" },
    seasonings: { bg1: "#F6F0E4", bg2: "#E9DAC0", accent: "#9B6A2F" },
    soups: { bg1: "#F8EFE6", bg2: "#ECDAC8", accent: "#A85E32" },
    herbs: { bg1: "#E7F4EE", bg2: "#CBE6D8", accent: "#1E7F5C" },
    juices: { bg1: "#FAF0E4", bg2: "#F2DAC0", accent: "#C26D24" },
  };
  const pal = paletteMap[kind];
  const a = pal.accent;
  const b = pal.bg2;

  return (
    <EditorialCanvas id={`food-${categoryKey}-${kind}`} palette={pal} title={title} className={className}>
      {kind === "dates" && (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M196 220 Q198 138 206 72" strokeWidth="3.2" />
          <path d="M206 72 Q158 50 116 74" />
          <path d="M206 72 Q166 76 136 108" />
          <path d="M206 72 Q252 50 292 74" />
          <path d="M206 72 Q244 76 272 108" />
          <ellipse cx="176" cy="130" rx="12" ry="18" fill={b} fillOpacity="0.85" />
          <ellipse cx="200" cy="142" rx="12" ry="18" fill={b} fillOpacity="0.85" />
          <ellipse cx="224" cy="130" rx="12" ry="18" fill={b} fillOpacity="0.85" />
          <ellipse cx="188" cy="166" rx="12" ry="18" fill={b} fillOpacity="0.85" />
          <ellipse cx="212" cy="166" rx="12" ry="18" fill={b} fillOpacity="0.85" />
          <line x1="130" y1="220" x2="270" y2="220" strokeWidth="3.2" />
        </g>
      )}

      {kind === "honey" && (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <g strokeOpacity="0.45" strokeWidth="2">
            <polygon points="104,88 124,76 144,88 144,110 124,122 104,110" fill={b} fillOpacity="0.6" />
            <polygon points="124,122 144,110 164,122 164,144 144,156 124,144" fill={b} fillOpacity="0.5" />
          </g>
          <rect x="168" y="64" width="64" height="18" rx="5" fill={b} fillOpacity="0.9" />
          <path d="M174 82 H226 C244 96 248 122 248 158 C248 190 236 214 218 214 H182 C164 214 152 190 152 158 C152 122 156 96 174 82 Z" fill={b} fillOpacity="0.8" />
          <rect x="172" y="124" width="56" height="44" rx="5" fill={pal.bg1} fillOpacity="0.9" />
          <path d="M184 142 Q200 132 216 142" strokeWidth="2.2" />
          <path d="M186 154 H214" strokeWidth="2.2" />
          <line x1="266" y1="92" x2="304" y2="54" />
          <ellipse cx="260" cy="98" rx="14" ry="9" transform="rotate(-45 260 98)" fill={b} fillOpacity="0.9" />
        </g>
      )}

      {kind === "olive-oil" && (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="178" y="42" width="24" height="16" rx="3" fill={b} />
          <path d="M181 58 V88 L156 122 V208 C156 215 161 220 168 220 H212 C219 220 224 215 224 208 V122 L199 88 V58 Z" fill={b} fillOpacity="0.82" />
          <rect x="166" y="138" width="48" height="48" rx="4" fill={pal.bg1} fillOpacity="0.9" />
          <path d="M190 150 C190 150 202 164 202 172 A12 12 0 1 1 178 172 C178 164 190 150 190 150 Z" fill={b} fillOpacity="0.7" />
          <path d="M238 198 Q266 158 294 120" />
          <ellipse cx="272" cy="176" rx="10" ry="13" fill={b} fillOpacity="0.9" />
          <path d="M256 154 C242 144 242 128 256 120 C268 128 268 144 256 154 Z" fill={b} fillOpacity="0.75" />
        </g>
      )}

      {kind === "olives" && (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M120 148 H280 C276 192 246 216 200 216 C154 216 124 192 120 148 Z" fill={b} fillOpacity="0.8" />
          <line x1="164" y1="216" x2="236" y2="216" strokeWidth="3.5" />
          <ellipse cx="164" cy="134" rx="16" ry="12" fill={b} fillOpacity="0.9" />
          <ellipse cx="200" cy="126" rx="16" ry="12" fill={b} fillOpacity="0.9" />
          <ellipse cx="236" cy="134" rx="16" ry="12" fill={b} fillOpacity="0.9" />
          <ellipse cx="182" cy="110" rx="15" ry="11" fill={b} fillOpacity="0.85" />
          <ellipse cx="218" cy="110" rx="15" ry="11" fill={b} fillOpacity="0.85" />
          <path d="M200 98 Q228 66 266 56" />
          <path d="M232 76 C220 62 224 46 240 44 C250 56 246 70 232 76 Z" fill={b} fillOpacity="0.8" />
        </g>
      )}

      {kind === "spices" && (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          {/* Mortar & Pestle */}
          <path d="M126 126 H274 C270 176 244 204 200 204 C156 204 130 176 126 126 Z" fill={b} fillOpacity="0.82" />
          <rect x="166" y="204" width="68" height="14" rx="4" fill={b} />
          <path d="M214 126 L254 58 C260 48 274 54 268 66 L236 126" fill={b} fillOpacity="0.7" />
          {/* Star Anise / Spice accents */}
          <circle cx="156" cy="90" r="16" strokeDasharray="4 4" strokeOpacity="0.65" />
          <path d="M156 76 V104 M142 90 H170 M146 80 L166 100 M166 80 L146 100" strokeWidth="2.2" />
        </g>
      )}

      {kind === "seasonings" && (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          {/* Twin Seasoning Jars & Culinary Blend */}
          <rect x="122" y="74" width="64" height="18" rx="4" fill={b} />
          <rect x="126" y="92" width="56" height="118" rx="10" fill={b} fillOpacity="0.78" />
          <rect x="136" y="126" width="36" height="44" rx="4" fill={pal.bg1} fillOpacity="0.9" />
          <rect x="214" y="92" width="64" height="18" rx="4" fill={b} />
          <rect x="218" y="110" width="56" height="100" rx="10" fill={b} fillOpacity="0.78" />
          <rect x="228" y="140" width="36" height="38" rx="4" fill={pal.bg1} fillOpacity="0.9" />
          <line x1="104" y1="212" x2="296" y2="212" strokeWidth="3.2" />
        </g>
      )}

      {kind === "soups" && (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          {/* Steaming Soup Bowl & Ladle */}
          <path d="M118 138 H282 C278 188 248 214 200 214 C152 214 122 188 118 138 Z" fill={b} fillOpacity="0.82" />
          <line x1="162" y1="214" x2="238" y2="214" strokeWidth="3.5" />
          <path d="M162 114 Q154 96 164 80 Q174 64 166 48" strokeWidth="2.5" />
          <path d="M200 112 Q192 92 202 76 Q212 60 204 44" strokeWidth="2.5" />
          <path d="M238 114 Q230 96 240 80 Q250 64 242 48" strokeWidth="2.5" />
          <path d="M248 138 L286 92" strokeWidth="3.2" />
        </g>
      )}

      {kind === "herbs" && (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M200 216 V64" strokeWidth="3.2" />
          <path d="M200 184 C162 184 140 160 140 130 C172 130 200 152 200 184 Z" fill={b} fillOpacity="0.82" />
          <path d="M200 152 C238 152 260 128 260 98 C228 98 200 120 200 152 Z" fill={b} fillOpacity="0.82" />
          <path d="M200 118 C170 118 154 98 154 74 C180 74 200 92 200 118 Z" fill={b} fillOpacity="0.72" />
          <circle cx="200" cy="54" r="12" fill={b} fillOpacity="0.9" />
          <line x1="130" y1="216" x2="270" y2="216" strokeWidth="3.2" />
        </g>
      )}

      {kind === "juices" && (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          {/* Natural Juice Carafe + Citrus Slice */}
          <path d="M164 56 H220 L212 94 L234 134 V206 C234 214 228 218 220 218 H164 C156 218 150 214 150 206 V134 L172 94 Z" fill={b} fillOpacity="0.8" />
          <path d="M150 152 Q192 140 234 152" />
          <circle cx="268" cy="178" r="36" fill={b} fillOpacity="0.85" />
          <circle cx="268" cy="178" r="26" />
          <line x1="268" y1="152" x2="268" y2="204" strokeWidth="2" />
          <line x1="242" y1="178" x2="294" y2="178" strokeWidth="2" />
          <line x1="250" y1="160" x2="286" y2="196" strokeWidth="2" />
          <line x1="286" y1="160" x2="250" y2="196" strokeWidth="2" />
        </g>
      )}
    </EditorialCanvas>
  );
}

// ============================================================================
// 7. INSTITUTIONAL PAGE HERO ILLUSTRATIONS (Trade, Investor, Downloads, Join, Sectors)
// ============================================================================
export type PageHeroVariant =
  | "trade"
  | "investor"
  | "downloads"
  | "join"
  | "construction"
  | "environmental"
  | "garment"
  | "food";

export function PageHeroIllustration({
  variant,
  title,
  className = "absolute inset-0 size-full object-cover pointer-events-none select-none",
}: {
  variant: PageHeroVariant;
  title: string;
  className?: string;
}) {
  const themeMap: Record<PageHeroVariant, { c1: string; c2: string; c3: string; accent: string; warm: string }> = {
    trade: { c1: "#F4FBF8", c2: "#EBF6F1", c3: "#FDF6EE", accent: "#16876C", warm: "#E68A1E" },
    investor: { c1: "#F3FAF8", c2: "#EAF4F1", c3: "#FDF6EE", accent: "#16876C", warm: "#E68A1E" },
    downloads: { c1: "#F4FBF8", c2: "#ECF6F2", c3: "#FCF7F0", accent: "#16876C", warm: "#D97706" },
    join: { c1: "#F3FBF8", c2: "#E9F5F0", c3: "#FDF5EC", accent: "#16876C", warm: "#E68A1E" },
    construction: { c1: "#FAF6F0", c2: "#F2EAE0", c3: "#EEF6F2", accent: "#8C6239", warm: "#E68A1E" },
    environmental: { c1: "#F2FBF6", c2: "#E6F4EC", c3: "#FCF7EE", accent: "#16876C", warm: "#E68A1E" },
    garment: { c1: "#F4F8FC", c2: "#EAF2F8", c3: "#FCF6EE", accent: "#2F5E8E", warm: "#E68A1E" },
    food: { c1: "#FBF7EE", c2: "#F4ECDC", c3: "#EEF7F2", accent: "#A37224", warm: "#16876C" },
  };
  const th = themeMap[variant];
  const bgId = `hero-bg-${variant}`;
  const gridId = `hero-grid-${variant}`;
  const glowGId = `hero-glow-g-${variant}`;
  const glowOId = `hero-glow-o-${variant}`;

  return (
    <svg
      viewBox="0 0 1200 460"
      preserveAspectRatio="xMidYMid slice"
      className={`${className} rtl:-scale-x-100`}
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id={bgId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={th.c1} />
          <stop offset="52%" stopColor={th.c2} />
          <stop offset="100%" stopColor={th.c3} />
        </linearGradient>
        <pattern id={gridId} width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M 28 0 L 0 0 0 28" fill="none" stroke={th.accent} strokeOpacity="0.09" strokeWidth="1" />
        </pattern>
        <radialGradient id={glowGId} cx="20%" cy="32%" r="48%">
          <stop offset="0%" stopColor={th.accent} stopOpacity="0.16" />
          <stop offset="100%" stopColor={th.accent} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={glowOId} cx="82%" cy="68%" r="46%">
          <stop offset="0%" stopColor={th.warm} stopOpacity="0.16" />
          <stop offset="100%" stopColor={th.warm} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1200" height="460" fill={`url(#${bgId})`} />
      <rect width="1200" height="460" fill={`url(#${gridId})`} />
      <rect width="1200" height="460" fill={`url(#${glowGId})`} />
      <rect width="1200" height="460" fill={`url(#${glowOId})`} />

      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* Corner Registration Marks */}
        <g stroke={th.accent} strokeOpacity="0.28" strokeWidth="1.8">
          <path d="M36 68 V36 H68" />
          <path d="M1164 68 V36 H1132" />
          <path d="M36 392 V424 H68" />
          <path d="M1164 392 V424 H1132" />
        </g>

        {variant === "trade" && (
          <g>
            {/* Subtle full-width baseline */}
            <line x1="60" y1="386" x2="1140" y2="386" stroke={th.accent} strokeOpacity="0.35" strokeWidth="2.4" />
            {/* Artwork composed cleanly on the side opposite the text (left in RTL, right in LTR) */}
            {/* Global Trade Globe */}
            <circle cx="745" cy="222" r="126" stroke={th.accent} strokeOpacity="0.52" strokeWidth="2.2" fill={th.accent} fillOpacity="0.08" />
            <ellipse cx="745" cy="222" rx="60" ry="126" stroke={th.accent} strokeOpacity="0.42" strokeWidth="1.8" />
            <line x1="619" y1="222" x2="871" y2="222" stroke={th.accent} strokeOpacity="0.42" strokeWidth="1.8" />
            <path d="M636 160 Q745 188 854 160" stroke={th.accent} strokeOpacity="0.38" strokeWidth="1.6" />
            <path d="M636 284 Q745 256 854 284" stroke={th.accent} strokeOpacity="0.38" strokeWidth="1.6" />
            {/* Trade Route Arcs */}
            <path d="M745 166 Q880 96 1018 226" stroke={th.warm} strokeOpacity="0.72" strokeWidth="2.2" strokeDasharray="6 6" />
            <circle cx="745" cy="166" r="5.5" fill={th.warm} />
            <circle cx="808" cy="246" r="4.8" fill={th.accent} />
            {/* Export Shipping Containers */}
            <g stroke={th.warm} strokeOpacity="0.65" strokeWidth="2.2">
              <rect x="928" y="322" width="78" height="42" rx="5" fill={th.warm} fillOpacity="0.14" />
              <rect x="1014" y="322" width="78" height="42" rx="5" fill={th.accent} fillOpacity="0.14" stroke={th.accent} />
              <rect x="970" y="272" width="78" height="42" rx="5" fill={th.warm} fillOpacity="0.16" />
              <line x1="912" y1="364" x2="1108" y2="364" stroke={th.accent} strokeWidth="2.6" />
            </g>
          </g>
        )}

        {variant === "investor" && (
          <g>
            {/* Subtle full-width baseline */}
            <line x1="60" y1="386" x2="1140" y2="386" stroke={th.accent} strokeOpacity="0.35" strokeWidth="2.4" />
            {/* Capital Growth Pillars (opposite text side) */}
            <g stroke={th.accent} strokeOpacity="0.54" strokeWidth="2.2">
              <rect x="616" y="302" width="38" height="84" rx="5" fill={th.accent} fillOpacity="0.12" />
              <rect x="668" y="258" width="38" height="128" rx="5" fill={th.accent} fillOpacity="0.16" />
              <rect x="720" y="210" width="38" height="176" rx="5" fill={th.accent} fillOpacity="0.20" />
              <rect x="772" y="160" width="38" height="226" rx="5" fill={th.warm} fillOpacity="0.18" stroke={th.warm} />
            </g>
            {/* Equity Growth Trend Curve */}
            <path d="M635 282 Q718 206 791 142" stroke={th.warm} strokeOpacity="0.78" strokeWidth="2.6" strokeDasharray="6 5" />
            <circle cx="791" cy="142" r="5.5" fill={th.warm} />
            {/* Governance Shield & Partnership Rings */}
            <circle cx="918" cy="236" r="56" stroke={th.accent} strokeOpacity="0.32" strokeWidth="2" />
            <circle cx="964" cy="236" r="56" stroke={th.warm} strokeOpacity="0.38" strokeWidth="2" />
            <path d="M1018 136 L1088 162 V222 C1088 266 1056 296 1018 312 C980 296 948 266 948 222 V162 Z" stroke={th.accent} strokeOpacity="0.62" strokeWidth="2.4" fill={th.accent} fillOpacity="0.10" />
            <path d="M992 224 L1012 244 L1048 202" stroke={th.warm} strokeWidth="3.2" />
          </g>
        )}

        {variant === "downloads" && (
          <g>
            {/* Subtle full-width baseline */}
            <line x1="60" y1="386" x2="1140" y2="386" stroke={th.accent} strokeOpacity="0.35" strokeWidth="2.4" />
            {/* Official Corporate Dossiers (opposite text side) */}
            <rect x="640" y="96" width="184" height="240" rx="14" stroke={th.accent} strokeOpacity="0.36" strokeWidth="2" fill={th.accent} fillOpacity="0.06" />
            <rect x="668" y="122" width="184" height="240" rx="14" stroke={th.accent} strokeOpacity="0.58" strokeWidth="2.4" fill={th.accent} fillOpacity="0.10" />
            <line x1="700" y1="170" x2="820" y2="170" stroke={th.accent} strokeOpacity="0.55" strokeWidth="2.2" />
            <line x1="700" y1="200" x2="796" y2="200" stroke={th.accent} strokeOpacity="0.42" strokeWidth="2" />
            <line x1="700" y1="230" x2="812" y2="230" stroke={th.accent} strokeOpacity="0.36" strokeWidth="2" />
            <rect x="700" y="266" width="120" height="58" rx="8" stroke={th.warm} strokeOpacity="0.55" strokeWidth="2" fill={th.warm} fillOpacity="0.10" />
            {/* Dashed Connector & Circular Download Badge */}
            <line x1="852" y1="236" x2="932" y2="236" stroke={th.accent} strokeOpacity="0.4" strokeWidth="2" strokeDasharray="6 6" />
            <circle cx="998" cy="236" r="64" stroke={th.warm} strokeOpacity="0.68" strokeWidth="2.4" fill={th.warm} fillOpacity="0.12" />
            <path d="M998 202 V248 M978 232 L998 252 L1018 232" stroke={th.warm} strokeWidth="3" />
            <path d="M972 266 H1024" stroke={th.accent} strokeWidth="2.6" />
          </g>
        )}

        {variant === "join" && (
          <g>
            {/* Subtle full-width baseline */}
            <line x1="60" y1="386" x2="1140" y2="386" stroke={th.accent} strokeOpacity="0.35" strokeWidth="2.4" />
            {/* Connected Talent & Career Network (opposite text side) */}
            <g stroke={th.accent} strokeOpacity="0.48" strokeWidth="2">
              <path d="M686 164 L820 212 M686 306 L822 250 M904 202 L1016 154 M904 248 L1018 306 M862 178 V124" strokeDasharray="6 6" />
              <circle cx="662" cy="156" r="28" fill={th.accent} fillOpacity="0.12" />
              <circle cx="662" cy="314" r="26" fill={th.warm} fillOpacity="0.14" stroke={th.warm} />
              <circle cx="862" cy="100" r="24" fill={th.accent} fillOpacity="0.10" />
              <circle cx="1042" cy="146" r="28" fill={th.accent} fillOpacity="0.12" />
              <circle cx="1042" cy="314" r="26" fill={th.warm} fillOpacity="0.14" stroke={th.warm} />
            </g>
            {/* Central Talent Hub */}
            <circle cx="862" cy="228" r="50" stroke={th.warm} strokeOpacity="0.78" strokeWidth="2.6" fill={th.warm} fillOpacity="0.14" />
            <circle cx="862" cy="214" r="14" stroke={th.warm} strokeWidth="2.4" />
            <path d="M838 256 C840 236 884 236 886 256" stroke={th.warm} strokeWidth="2.4" />
          </g>
        )}

        {variant === "construction" && (
          <g stroke={th.accent} strokeOpacity="0.55" strokeWidth="2.4">
            {/* Subtle full-width baseline */}
            <line x1="60" y1="386" x2="1140" y2="386" strokeWidth="2.6" strokeOpacity="0.45" />
            {/* Artwork composed cleanly on the side opposite the hero text (left in RTL, right in LTR) */}
            {/* Arch Bridge */}
            <path d="M560 344 H744" strokeWidth="2.6" />
            <path d="M572 386 Q614 324 656 386" fill={th.accent} fillOpacity="0.10" />
            <path d="M660 386 Q702 324 744 386" fill={th.accent} fillOpacity="0.10" />
            {/* Stepped Architectural Tower */}
            <path d="M768 386 V128 H822 V98 H864 V128 H896 V386 Z" fill={th.accent} fillOpacity="0.15" />
            <line x1="843" y1="98" x2="843" y2="62" />
            <line x1="786" y1="166" x2="878" y2="166" strokeOpacity="0.45" />
            <line x1="786" y1="204" x2="878" y2="204" strokeOpacity="0.45" />
            <line x1="786" y1="242" x2="878" y2="242" strokeOpacity="0.45" />
            <line x1="786" y1="280" x2="878" y2="280" strokeOpacity="0.45" />
            {/* Tower Crane (kept safely within x <= 1110 to prevent edge clipping) */}
            <rect x="954" y="116" width="22" height="270" fill={th.accent} fillOpacity="0.10" />
            <path d="M908 116 H1110 L965 76 Z" stroke={th.warm} strokeOpacity="0.82" />
            <line x1="1066" y1="116" x2="1066" y2="196" stroke={th.warm} strokeDasharray="5 5" />
            <rect x="1032" y="196" width="68" height="20" rx="3" stroke={th.warm} fill={th.warm} fillOpacity="0.18" />
          </g>
        )}

        {variant === "environmental" && (
          <g stroke={th.accent} strokeOpacity="0.58" strokeWidth="2.4">
            {/* Rolling Hills Full Width */}
            <path d="M40 386 Q320 332 620 356 T1160 386" fill={th.accent} fillOpacity="0.07" />
            <line x1="40" y1="386" x2="1160" y2="386" strokeWidth="2.6" strokeOpacity="0.45" />

            {/* Light Minimal Wind Turbine behind the text side (right in RTL, left in LTR) for high readability */}
            <g strokeOpacity="0.34">
              <line x1="210" y1="176" x2="210" y2="386" strokeWidth="2.6" />
              <circle cx="210" cy="176" r="5.5" fill={th.accent} fillOpacity="0.45" />
              <path
                d="M210 170 L204 102 L216 170 M215 179 L272 210 L208 183 M205 179 L150 212 L212 183"
                fill={th.accent}
                fillOpacity="0.10"
              />
            </g>

            {/* Focal Artwork on the side opposite the text (left in RTL, right in LTR) */}
            {/* Circular Economy Leaf Ring */}
            <circle cx="786" cy="218" r="112" strokeDasharray="10 8" strokeOpacity="0.42" />
            <path d="M722 272 C722 192 782 148 850 148 C850 214 806 272 722 272 Z" fill={th.accent} fillOpacity="0.18" />
            <path d="M722 272 Q780 216 834 168" stroke={th.warm} strokeWidth="2.6" />

            {/* Sun & Solar Array */}
            <circle cx="1032" cy="116" r="26" stroke={th.warm} fill={th.warm} fillOpacity="0.18" />
            <polygon points="956,334 1100,334 1080,254 976,254" fill={th.accent} fillOpacity="0.14" />
            <line x1="1028" y1="254" x2="1028" y2="334" strokeWidth="2" />
            <line x1="966" y1="294" x2="1090" y2="294" strokeWidth="2" />
            <line x1="1028" y1="334" x2="1028" y2="386" />
          </g>
        )}

        {variant === "garment" && (
          <g stroke={th.accent} strokeOpacity="0.58" strokeWidth="2.4">
            {/* Subtle Stitched Seam Wave near bottom (keeps text area completely clean) */}
            <path d="M50 386 Q340 362 640 384 T1150 374" stroke={th.warm} strokeOpacity="0.52" strokeDasharray="9 7" />

            {/* Artwork composed cleanly on the side opposite the text (left in RTL, right in LTR) */}
            {/* Tailored Garment on Wooden Hanger */}
            <path d="M736 92 A12 12 0 1 1 748 104 L736 114 L674 142 H798 L736 114" stroke={th.warm} />
            <path
              d="M678 142 L736 162 L794 142 L846 178 L828 294 L796 288 L792 210 L786 334 H686 L680 210 L676 288 L644 294 L626 178 Z"
              fill={th.accent}
              fillOpacity="0.14"
            />
            <line x1="736" y1="162" x2="736" y2="334" strokeOpacity="0.45" />

            {/* Spool / Yarn Cone with Wrapped Thread Lines */}
            <path d="M894 334 L912 204 H948 L966 334 Z" fill={th.accent} fillOpacity="0.14" />
            <ellipse cx="930" cy="204" rx="18" ry="5.5" fill={th.accent} fillOpacity="0.20" />
            <ellipse cx="930" cy="334" rx="36" ry="7.5" fill={th.accent} fillOpacity="0.16" />
            <line x1="908" y1="238" x2="952" y2="238" strokeOpacity="0.4" strokeWidth="1.6" />
            <line x1="904" y1="268" x2="956" y2="268" strokeOpacity="0.4" strokeWidth="1.6" />
            <line x1="900" y1="298" x2="960" y2="298" strokeOpacity="0.4" strokeWidth="1.6" />

            {/* Properly Crossed Tailor Shears */}
            <g stroke={th.warm} strokeOpacity="0.82">
              <circle cx="1018" cy="316" r="15" fill={th.warm} fillOpacity="0.14" />
              <circle cx="1066" cy="316" r="15" fill={th.warm} fillOpacity="0.14" />
              {/* Crossing blades meeting cleanly at pivot (1042, 260) */}
              <line x1="1024" y1="302" x2="1076" y2="194" strokeWidth="2.6" />
              <line x1="1060" y1="302" x2="1008" y2="194" strokeWidth="2.6" />
              <circle cx="1042" cy="264" r="3.5" fill={th.warm} />
            </g>
          </g>
        )}

        {variant === "food" && (
          <g stroke={th.accent} strokeOpacity="0.6" strokeWidth="2.4">
            {/* Subtle full-width baseline */}
            <line x1="60" y1="386" x2="1140" y2="386" strokeWidth="2.6" strokeOpacity="0.45" />

            {/* Artwork composed cleanly on the side opposite the text (left in RTL, right in LTR) */}
            {/* Artisanal Honey Jar with Honeycomb Emblem Inside */}
            <rect x="652" y="162" width="84" height="22" rx="6" fill={th.accent} fillOpacity="0.20" />
            <path
              d="M660 184 H728 C748 202 754 236 754 286 C754 334 738 386 716 386 H672 C650 386 634 334 634 286 C634 236 640 202 660 184 Z"
              fill={th.accent}
              fillOpacity="0.14"
            />
            <polygon points="694,254 714,266 714,290 694,302 674,290 674,266" fill={th.warm} fillOpacity="0.16" stroke={th.warm} strokeWidth="1.8" />

            {/* Extra Virgin Olive Oil Bottle */}
            <rect x="822" y="136" width="28" height="18" rx="4" stroke={th.warm} fill={th.warm} fillOpacity="0.18" />
            <path
              d="M826 154 V192 L798 232 V374 C798 381 803 386 810 386 H862 C869 386 874 381 874 374 V232 L846 192 V154 Z"
              fill={th.warm}
              fillOpacity="0.14"
              stroke={th.warm}
            />
            <rect x="814" y="264" width="44" height="56" rx="6" stroke={th.warm} strokeOpacity="0.6" strokeWidth="1.8" fill="#FFFFFF" fillOpacity="0.45" />

            {/* Botanical Olive Branch & Organic Leaf Spray */}
            <g stroke={th.warm} strokeOpacity="0.8">
              <path d="M946 386 Q976 266 1054 156" strokeWidth="2.6" />
              {/* Paired Botanical Leaves Attached to Stem */}
              <path d="M976 296 Q940 272 938 242 Q968 250 976 296 Z" fill={th.warm} fillOpacity="0.16" />
              <path d="M992 260 Q1034 252 1056 226 Q1022 222 992 260 Z" fill={th.warm} fillOpacity="0.16" />
              <path d="M1014 218 Q984 190 986 160 Q1014 174 1014 218 Z" fill={th.warm} fillOpacity="0.16" />
              <path d="M1032 188 Q1068 184 1090 162 Q1060 156 1032 188 Z" fill={th.warm} fillOpacity="0.16" />
              {/* Olives / Fruit Clusters */}
              <ellipse cx="964" cy="322" rx="9" ry="13" fill={th.accent} fillOpacity="0.22" stroke={th.accent} />
              <ellipse cx="994" cy="304" rx="9" ry="13" fill={th.accent} fillOpacity="0.22" stroke={th.accent} />
              <ellipse cx="1032" cy="264" rx="9" ry="13" fill={th.accent} fillOpacity="0.22" stroke={th.accent} />
            </g>
          </g>
        )}
      </g>
    </svg>
  );
}

// ============================================================================
// 8. HOMEPAGE "SECTORS AT A GLANCE" 4:3 EDITORIAL ILLUSTRATIONS
// ============================================================================
export function SectorOverviewIllustration({
  slug,
  title,
  className = "aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105 motion-reduce:transition-none",
}: {
  slug: string;
  title: string;
  className?: string;
}) {
  const sectorKey: "construction" | "environmental" | "garment" | "food" =
    slug === "construction" || slug === "environmental" || slug === "garment" || slug === "food"
      ? slug
      : "construction";

  const paletteMap: Record<typeof sectorKey, Palette> = {
    construction: { bg1: "#F5EFE7", bg2: "#E7D9C8", accent: "#8C6239" },
    environmental: { bg1: "#EAF4EE", bg2: "#CFE5D8", accent: "#16876C" },
    garment: { bg1: "#EBF1F7", bg2: "#D3E1EF", accent: "#2F5E8E" },
    food: { bg1: "#F9F4E8", bg2: "#EFE3C6", accent: "#A37224" },
  };
  const pal = paletteMap[sectorKey];
  const a = pal.accent;
  const b = pal.bg2;
  const gradId = `sec-ov-grad-${sectorKey}`;
  const gridId = `sec-ov-grid-${sectorKey}`;

  return (
    <svg
      viewBox="0 0 640 480"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={pal.bg1} />
          <stop offset="100%" stopColor={pal.bg2} />
        </linearGradient>
        <pattern id={gridId} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke={a} strokeOpacity="0.07" strokeWidth="1" />
        </pattern>
      </defs>

      <rect width="640" height="480" fill={`url(#${gradId})`} />
      <rect width="640" height="480" fill={`url(#${gridId})`} />

      {/* 1. CONSTRUCTION & REAL ESTATE */}
      {sectorKey === "construction" && (
        <g fill="none" stroke={a} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="320" cy="235" r="168" strokeOpacity="0.14" strokeDasharray="8 8" />
          <line x1="68" y1="382" x2="572" y2="382" strokeWidth="3.8" />

          {/* Left Residential Building */}
          <rect x="108" y="216" width="96" height="166" rx="6" fill={b} fillOpacity="0.72" />
          <line x1="128" y1="248" x2="184" y2="248" />
          <line x1="128" y1="280" x2="184" y2="280" />
          <line x1="128" y1="312" x2="184" y2="312" />
          <line x1="128" y1="344" x2="184" y2="344" />

          {/* Center Stepped High-Rise Tower */}
          <path d="M226 382 V140 H282 V108 H326 V140 H364 V382 Z" fill={b} fillOpacity="0.85" />
          <line x1="304" y1="108" x2="304" y2="72" />
          <line x1="248" y1="178" x2="342" y2="178" />
          <line x1="248" y1="214" x2="342" y2="214" />
          <line x1="248" y1="250" x2="342" y2="250" />
          <line x1="248" y1="286" x2="342" y2="286" />
          <line x1="248" y1="322" x2="342" y2="322" />

          {/* Right Tower Crane & Structural Beam */}
          <rect x="424" y="132" width="26" height="250" fill={b} fillOpacity="0.58" />
          <line x1="424" y1="176" x2="450" y2="202" strokeWidth="2" />
          <line x1="450" y1="176" x2="424" y2="202" strokeWidth="2" />
          <line x1="424" y1="234" x2="450" y2="260" strokeWidth="2" />
          <line x1="450" y1="234" x2="424" y2="260" strokeWidth="2" />
          <line x1="424" y1="292" x2="450" y2="318" strokeWidth="2" />
          <line x1="450" y1="292" x2="424" y2="318" strokeWidth="2" />
          <path d="M366 132 H554 L437 94 Z" fill={b} fillOpacity="0.55" />
          <rect x="370" y="132" width="28" height="16" rx="2" fill={a} fillOpacity="0.25" />
          <line x1="514" y1="132" x2="514" y2="212" strokeDasharray="5 5" />
          <path d="M506 212 Q514 226 522 212" />
          <rect x="476" y="226" width="76" height="18" rx="3" fill={b} fillOpacity="0.9" />

          {/* Blueprint Dimension Line */}
          <g strokeOpacity="0.45" strokeWidth="1.8">
            <line x1="108" y1="184" x2="204" y2="184" strokeDasharray="4 4" />
            <line x1="108" y1="176" x2="108" y2="192" />
            <line x1="204" y1="176" x2="204" y2="192" />
          </g>
        </g>
      )}

      {/* 2. SUSTAINABILITY & ENVIRONMENT */}
      {sectorKey === "environmental" && (
        <g fill="none" stroke={a} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M68 382 Q210 318 330 356 T572 382" fill={b} fillOpacity="0.52" />
          <line x1="68" y1="382" x2="572" y2="382" strokeWidth="3.8" />

          {/* Left Sun & Solar Panel */}
          <circle cx="144" cy="138" r="28" fill={b} fillOpacity="0.82" />
          <g strokeWidth="2.4">
            <line x1="144" y1="92" x2="144" y2="102" />
            <line x1="144" y1="174" x2="144" y2="184" />
            <line x1="98" y1="138" x2="108" y2="138" />
            <line x1="180" y1="138" x2="190" y2="138" />
            <line x1="112" y1="106" x2="119" y2="113" />
            <line x1="169" y1="163" x2="176" y2="170" />
            <line x1="176" y1="106" x2="169" y2="113" />
            <line x1="119" y1="163" x2="112" y2="170" />
          </g>
          <polygon points="94,328 228,328 208,248 114,248" fill={b} fillOpacity="0.84" />
          <line x1="161" y1="248" x2="161" y2="328" strokeWidth="2.2" />
          <line x1="134" y1="248" x2="124" y2="328" strokeWidth="2.2" />
          <line x1="188" y1="248" x2="198" y2="328" strokeWidth="2.2" />
          <line x1="104" y1="288" x2="218" y2="288" strokeWidth="2.2" />
          <line x1="161" y1="328" x2="161" y2="382" />

          {/* Center Circular Economy Ring & Leaf */}
          <circle cx="332" cy="212" r="108" strokeDasharray="12 8" strokeOpacity="0.5" />
          <path d="M262 264 C262 180 326 138 400 138 C400 208 352 264 262 264 Z" fill={b} fillOpacity="0.88" />
          <path d="M262 264 Q324 206 380 158" />
          <path d="M306 222 L342 216" strokeWidth="2.4" />
          <path d="M332 196 L326 168" strokeWidth="2.4" />
          <polyline points="424,166 436,186 414,186" strokeWidth="2.8" />
          <polyline points="240,258 228,238 250,238" strokeWidth="2.8" />

          {/* Right Wind Turbine */}
          <line x1="506" y1="184" x2="506" y2="382" strokeWidth="3.6" />
          <circle cx="506" cy="184" r="7" fill={a} />
          <path d="M506 177 L499 108 L513 177" fill={b} fillOpacity="0.85" />
          <path d="M512 188 L566 220 L504 192" fill={b} fillOpacity="0.85" />
          <path d="M500 188 L448 222 L508 192" fill={b} fillOpacity="0.85" />
        </g>
      )}

      {/* 3. APPAREL MANUFACTURING & FASHION DEVELOPMENT */}
      {sectorKey === "garment" && (
        <g fill="none" stroke={a} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M68 378 Q210 338 320 374 T572 358" strokeDasharray="9 7" strokeOpacity="0.5" strokeWidth="2.4" />

          {/* Left Yarn Cone */}
          <path d="M98 346 L118 206 H158 L178 346 Z" fill={b} fillOpacity="0.84" />
          <ellipse cx="138" cy="206" rx="20" ry="6" fill={b} />
          <ellipse cx="138" cy="346" rx="40" ry="9" fill={b} />
          <path d="M108 242 Q138 254 168 242" strokeWidth="2.2" />
          <path d="M104 276 Q138 288 172 276" strokeWidth="2.2" />
          <path d="M100 310 Q138 322 176 310" strokeWidth="2.2" />

          {/* Center Signature Tailored Garment on Hanger */}
          <path d="M320 74 A14 14 0 1 1 332 88 L320 100 L256 130 H384 L320 100" strokeWidth="3" />
          <path
            d="M262 130 L320 150 L378 130 L432 168 L414 316 L382 310 L376 218 L370 356 H270 L264 218 L258 310 L226 316 L208 168 Z"
            fill={b}
            fillOpacity="0.86"
          />
          <path d="M284 138 L308 180 L320 150 L332 180 L356 138" />
          <line x1="320" y1="150" x2="320" y2="356" />
          <circle cx="320" cy="208" r="3.5" fill={a} />
          <circle cx="320" cy="248" r="3.5" fill={a} />
          <circle cx="320" cy="288" r="3.5" fill={a} />
          <rect x="336" y="212" width="26" height="28" rx="3" />

          {/* Right Fabric Roll & Quality Tag */}
          <ellipse cx="478" cy="264" rx="24" ry="52" fill={b} fillOpacity="0.86" />
          <ellipse cx="478" cy="264" rx="10" ry="20" />
          <path d="M478 212 H554 C568 212 578 235 578 264 C578 293 568 316 554 316 H478" fill={b} fillOpacity="0.6" />
          <rect x="462" y="114" width="74" height="40" rx="8" fill={b} fillOpacity="0.82" />
          <circle cx="478" cy="134" r="4" fill={a} />
          <line x1="490" y1="128" x2="524" y2="128" strokeWidth="2.4" />
          <line x1="490" y1="140" x2="516" y2="140" strokeWidth="2.4" />
        </g>
      )}

      {/* 4. NATURAL PRODUCTS & FOOD */}
      {sectorKey === "food" && (
        <g fill="none" stroke={a} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="68" y1="382" x2="572" y2="382" strokeWidth="3.8" />

          {/* Left Palm Frond & Dates */}
          <path d="M132 382 Q138 256 168 152" strokeWidth="3.4" />
          <path d="M168 152 Q118 130 78 158" />
          <path d="M168 152 Q128 160 98 196" />
          <path d="M168 152 Q212 132 248 162" />
          <ellipse cx="144" cy="214" rx="11" ry="16" fill={b} fillOpacity="0.88" />
          <ellipse cx="164" cy="226" rx="11" ry="16" fill={b} fillOpacity="0.88" />
          <ellipse cx="152" cy="248" rx="11" ry="16" fill={b} fillOpacity="0.88" />
          <ellipse cx="184" cy="218" rx="11" ry="16" fill={b} fillOpacity="0.88" />

          {/* Center Honey Jar & Honeycomb */}
          <g strokeOpacity="0.45" strokeWidth="2.2">
            <polygon points="246,144 270,130 294,144 294,170 270,184 246,170" fill={b} fillOpacity="0.6" />
            <polygon points="294,144 318,130 342,144 342,170 318,184 294,170" fill={b} fillOpacity="0.45" />
          </g>
          <rect x="278" y="178" width="84" height="22" rx="6" fill={b} fillOpacity="0.92" />
          <path d="M286 200 H354 C374 218 380 250 380 294 C380 336 364 382 342 382 H298 C276 382 260 336 260 294 C260 250 266 218 286 200 Z" fill={b} fillOpacity="0.85" />
          <rect x="284" y="254" width="72" height="54" rx="6" fill={pal.bg1} fillOpacity="0.9" />
          <path d="M300 276 Q320 264 340 276" strokeWidth="2.4" />
          <path d="M304 290 H336" strokeWidth="2.4" />
          <line x1="398" y1="194" x2="438" y2="154" />
          <ellipse cx="392" cy="200" rx="15" ry="10" transform="rotate(-45 392 200)" fill={b} fillOpacity="0.9" />

          {/* Right Extra Virgin Olive Oil Bottle & Branch */}
          <rect x="464" y="138" width="28" height="18" rx="4" fill={b} />
          <path d="M468 156 V192 L440 232 V368 C440 376 446 382 454 382 H502 C510 382 516 376 516 368 V232 L488 192 V156 Z" fill={b} fillOpacity="0.84" />
          <rect x="452" y="264" width="52" height="54" rx="5" fill={pal.bg1} fillOpacity="0.9" />
          <circle cx="478" cy="291" r="11" />
          <path d="M518 338 Q544 298 570 258" />
          <ellipse cx="552" cy="316" rx="11" ry="15" fill={b} fillOpacity="0.9" />
          <path d="M538 292 C522 280 524 262 540 254 C552 264 550 282 538 292 Z" fill={b} fillOpacity="0.8" />
        </g>
      )}
    </svg>
  );
}

// ============================================================================
// 9. HOMEPAGE HERO WORLD MAP EDITORIAL ILLUSTRATION
//    (Translates "Main Home Page.png" World Map into the Architectural Editorial System)
// ============================================================================
// Precompute merged SVG path strings once at module load so the homepage hero map
// renders only 2 country <path> nodes instead of 177 separate DOM elements.
const HOME_MAP_COUNTRIES_PATH = WORLD_COUNTRIES
  .filter((c) => c.iso2 !== "EG" && c.iso3 !== "EGY")
  .map((c) => c.d)
  .join(" ");

const HOME_MAP_EGYPT_PATH = WORLD_COUNTRIES
  .filter((c) => c.iso2 === "EG" || c.iso3 === "EGY")
  .map((c) => c.d)
  .join(" ");

export function HomeHeroMapIllustration({
  title = "Building a Sustainable Future Together",
  className = "absolute inset-0 size-full object-cover pointer-events-none select-none",
}: {
  title?: string;
  className?: string;
}) {
  const cairo = projectLatLng(30.0444, 31.2357);
  const hubs = [
    { ...projectLatLng(24.7136, 46.6753), color: "#16876C" }, // Riyadh
    { ...projectLatLng(25.2048, 55.2708), color: "#E68A1E" }, // Dubai
    { ...projectLatLng(51.5074, -0.1278), color: "#E68A1E" }, // London
    { ...projectLatLng(52.52, 13.405), color: "#16876C" }, // Berlin
    { ...projectLatLng(40.7128, -74.006), color: "#E68A1E" }, // New York
    { ...projectLatLng(1.3521, 103.8198), color: "#16876C" }, // Singapore
    { ...projectLatLng(-1.2921, 36.8219), color: "#16876C" }, // Nairobi
    { ...projectLatLng(-33.8688, 151.2093), color: "#E68A1E" }, // Sydney
  ];

  return (
    <svg
      viewBox="0 0 1000 500"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id="home-map-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5FBF8" />
          <stop offset="52%" stopColor="#ECF7F2" />
          <stop offset="100%" stopColor="#FDF6EE" />
        </linearGradient>
        <pattern id="home-map-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#16876C" strokeOpacity="0.08" strokeWidth="0.7" />
        </pattern>
        <radialGradient id="home-map-glow-green" cx="24%" cy="34%" r="48%">
          <stop offset="0%" stopColor="#16876C" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#16876C" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="home-map-glow-orange" cx="80%" cy="66%" r="46%">
          <stop offset="0%" stopColor="#E68A1E" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#E68A1E" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Luminous Light Editorial Backdrop Supported by Brand Green & Brand Orange */}
      <rect width="1000" height="500" fill="url(#home-map-bg)" />
      <rect width="1000" height="500" fill="url(#home-map-grid)" />
      <rect width="1000" height="500" fill="url(#home-map-glow-green)" />
      <rect width="1000" height="500" fill="url(#home-map-glow-orange)" />

      {/* Geographic Graticule Lines */}
      <path
        d={WORLD_GRATICULE_PATH}
        fill="none"
        stroke="#16876C"
        strokeOpacity="0.13"
        strokeWidth="0.6"
        strokeDasharray="3 3"
      />

      {/* Crisp Natural Earth 110m Vector World Countries (merged into 2 static paths for instant paint) */}
      <g strokeLinejoin="round" strokeLinecap="round">
        <path
          d={HOME_MAP_COUNTRIES_PATH}
          fill="#16876C"
          fillOpacity={0.16}
          stroke="#0F6E57"
          strokeOpacity={0.52}
          strokeWidth={0.65}
        />
        {HOME_MAP_EGYPT_PATH && (
          <path
            d={HOME_MAP_EGYPT_PATH}
            fill="#E68A1E"
            fillOpacity={0.34}
            stroke="#C76D08"
            strokeOpacity={0.85}
            strokeWidth={1.1}
          />
        )}
      </g>

      {/* Geographically Accurate Trade & Connectivity Arcs Radiating from Egypt / Cairo */}
      <g fill="none" strokeLinecap="round">
        {hubs.map((hub, idx) => {
          const mx = (cairo.x + hub.x) / 2;
          const dist = Math.hypot(hub.x - cairo.x, hub.y - cairo.y);
          const my = Math.min(cairo.y, hub.y) - Math.min(72, dist * 0.22);
          return (
            <path
              key={`arc-${idx}`}
              d={`M ${cairo.x.toFixed(1)} ${cairo.y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${hub.x.toFixed(1)} ${hub.y.toFixed(1)}`}
              stroke={hub.color}
              strokeOpacity="0.72"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
          );
        })}
      </g>

      {/* Primary Hub (Egypt) & Global Partner Nodes */}
      <g>
        <circle cx={cairo.x} cy={cairo.y} r="4.8" fill="#E68A1E" />
        <circle cx={cairo.x} cy={cairo.y} r="10.5" fill="none" stroke="#E68A1E" strokeOpacity="0.6" strokeWidth="1.3" />
        <circle cx={cairo.x} cy={cairo.y} r="18" fill="none" stroke="#16876C" strokeOpacity="0.28" strokeWidth="1" />
        {hubs.map((hub, idx) => (
          <g key={`hub-${idx}`}>
            <circle cx={hub.x} cy={hub.y} r="3.2" fill={hub.color} />
            <circle cx={hub.x} cy={hub.y} r="7.5" fill="none" stroke={hub.color} strokeOpacity="0.35" strokeWidth="1" />
          </g>
        ))}
      </g>

      {/* Architectural Corner Registration Marks */}
      <g stroke="#16876C" strokeOpacity="0.28" strokeWidth="1.2" fill="none">
        <path d="M26 50 V26 H50" />
        <path d="M974 50 V26 H950" />
        <path d="M26 450 V474 H50" />
        <path d="M974 450 V474 H950" />
      </g>
    </svg>
  );
}

// ============================================================================
// 10. ABOUT PAGE "WHO WE ARE" 4:3 CORPORATE MULTI-SECTOR ILLUSTRATION
// ============================================================================
export function AboutWhoWeAreIllustration({
  title = "SAMI BIN AYYAD GROUP Corporate",
  className = "aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105",
}: {
  title?: string;
  className?: string;
}) {
  const a = "#16876C";
  const w = "#9A6F44";
  const b = "#D2E6DA";

  return (
    <svg
      viewBox="0 0 640 480"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id="about-wwa-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ECF5F0" />
          <stop offset="100%" stopColor="#D2E6DA" />
        </linearGradient>
        <pattern id="about-wwa-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke={a} strokeOpacity="0.07" strokeWidth="1" />
        </pattern>
      </defs>

      <rect width="640" height="480" fill="url(#about-wwa-grad)" />
      <rect width="640" height="480" fill="url(#about-wwa-grid)" />

      <g fill="none" stroke={a} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
        {/* Outer Architectural Orbit Ring */}
        <circle cx="320" cy="240" r="168" strokeOpacity="0.22" strokeDasharray="8 8" />
        <circle cx="320" cy="240" r="112" strokeOpacity="0.16" />

        {/* Connecting Radial Structural Lines to the 4 Core Sectors */}
        <line x1="176" y1="138" x2="256" y2="196" strokeDasharray="5 5" strokeOpacity="0.55" />
        <line x1="464" y1="138" x2="384" y2="196" strokeDasharray="5 5" strokeOpacity="0.55" />
        <line x1="176" y1="342" x2="256" y2="284" strokeDasharray="5 5" strokeOpacity="0.55" />
        <line x1="464" y1="342" x2="384" y2="284" strokeDasharray="5 5" strokeOpacity="0.55" />

        {/* Centerpiece: Unified Corporate Institutional Shield & Headquarters Monolith */}
        <path
          d="M320 144 L394 172 V244 C394 294 360 328 320 346 C280 328 246 294 246 244 V172 Z"
          fill="#FFFFFF"
          fillOpacity="0.72"
          stroke={a}
          strokeWidth="3.2"
        />
        {/* Corporate Architectural Pillars Inside Shield */}
        <rect x="282" y="226" width="22" height="62" rx="2" fill={b} fillOpacity="0.85" />
        <rect x="309" y="196" width="24" height="92" rx="2" fill={b} fillOpacity="0.95" />
        <rect x="338" y="236" width="20" height="52" rx="2" fill={b} fillOpacity="0.85" />
        <line x1="270" y1="288" x2="370" y2="288" strokeWidth="3.2" />
        <circle cx="321" cy="176" r="5" fill={w} stroke={w} />

        {/* Top-Left Node: Construction & Real Estate */}
        <g>
          <rect x="92" y="72" width="110" height="86" rx="16" fill="#FFFFFF" fillOpacity="0.68" stroke={w} />
          <path d="M122 138 V100 H144 V90 H162 V100 H172 V138 Z" fill="#EFE4D6" stroke={w} strokeWidth="2.4" />
          <line x1="112" y1="138" x2="182" y2="138" stroke={w} strokeWidth="2.6" />
          <line x1="132" y1="114" x2="160" y2="114" stroke={w} strokeWidth="1.8" />
          <line x1="132" y1="126" x2="160" y2="126" stroke={w} strokeWidth="1.8" />
        </g>

        {/* Top-Right Node: Environment & Sustainability */}
        <g>
          <rect x="438" y="72" width="110" height="86" rx="16" fill="#FFFFFF" fillOpacity="0.68" stroke={a} />
          <path d="M472 136 C472 104 494 90 518 90 C518 114 502 136 472 136 Z" fill={b} fillOpacity="0.9" stroke={a} strokeWidth="2.4" />
          <path d="M472 136 Q494 114 510 98" stroke={a} strokeWidth="2.2" />
        </g>

        {/* Bottom-Left Node: Apparel Manufacturing */}
        <g>
          <rect x="92" y="322" width="110" height="86" rx="16" fill="#FFFFFF" fillOpacity="0.68" stroke="#2F5E8E" />
          <path
            d="M128 344 L147 352 L166 344 L182 358 L174 374 L165 370 V392 H129 V370 L120 374 L112 358 Z"
            fill="#D8E5F2"
            stroke="#2F5E8E"
            strokeWidth="2.4"
          />
          <line x1="147" y1="352" x2="147" y2="392" stroke="#2F5E8E" strokeWidth="1.8" />
        </g>

        {/* Bottom-Right Node: Natural Products & Food */}
        <g>
          <rect x="438" y="322" width="110" height="86" rx="16" fill="#FFFFFF" fillOpacity="0.68" stroke={w} />
          <rect x="478" y="340" width="30" height="8" rx="3" fill="#EFE3C6" stroke={w} strokeWidth="2.2" />
          <path
            d="M481 348 H505 C512 354 514 366 514 378 C514 388 509 394 502 394 H484 C477 394 472 388 472 378 C472 366 474 354 481 348 Z"
            fill="#EFE3C6"
            stroke={w}
            strokeWidth="2.4"
          />
          <path d="M484 370 Q493 364 502 370" stroke={w} strokeWidth="1.8" />
        </g>

        {/* Subtle Corner Framing Marks */}
        <g stroke={a} strokeOpacity="0.32" strokeWidth="1.8">
          <path d="M36 62 V36 H62" />
          <path d="M604 62 V36 H578" />
          <path d="M36 418 V444 H62" />
          <path d="M604 418 V444 H578" />
        </g>
      </g>
    </svg>
  );
}
