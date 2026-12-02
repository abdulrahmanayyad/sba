import React from "react";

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
    // --- APPAREL SERVICES ---
    if (serviceId === "srv-app-oem" || serviceId === "srv-app-cm") {
      return (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M105 186 H295 V158 H255 V98 C255 78 240 68 215 68 H135 C120 68 115 78 115 98 V128 H155 V108 H215 V158 H105 Z" fill={b} fillOpacity="0.7" />
          <line x1="135" y1="128" x2="135" y2="155" />
          <line x1="95" y1="202" x2="305" y2="202" strokeDasharray="7 5" />
          <rect x="190" y="48" width="18" height="20" rx="2" fill={b} />
        </g>
      );
    }
    if (serviceId === "srv-app-odm" || serviceId === "srv-app-design-dev") {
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
    if (serviceId === "srv-app-fob" || serviceId === "srv-app-bulk") {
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
    if (serviceId === "srv-app-sampling") {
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
    if (serviceId === "srv-app-fabric-dev") {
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
    if (serviceId === "srv-app-brand-advisory") {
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
    if (serviceId === "srv-env-renewable-energy" || serviceId === "srv-env-waste-to-energy") {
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
    if (serviceId === "srv-env-carbon" || serviceId === "srv-env-biogas") {
      return (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M135 162 H265 C286 162 298 148 298 130 C298 112 284 98 265 98 C259 72 236 56 208 56 C178 56 154 76 150 104 C132 106 118 120 118 138 C118 152 126 162 135 162 Z" fill={b} fillOpacity="0.7" />
          <path d="M200 94 V142 M186 128 L200 144 L214 128" strokeWidth="3.5" />
          <path d="M158 192 Q200 176 242 192" strokeDasharray="5 4" />
        </g>
      );
    }
    if (serviceId === "srv-env-monitoring-lab" || serviceId === "srv-env-biotech" || serviceId === "srv-env-rd") {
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
    if (serviceId === "srv-env-waste-mgmt" || serviceId === "srv-env-industrial-waste" || serviceId === "srv-env-solid-recycling") {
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
    if (serviceId === "srv-env-iso-systems" || serviceId === "srv-env-qhse") {
      return (
        <g fill="none" stroke={a} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M200 46 L272 74 V130 C272 172 240 200 200 214 C160 200 128 172 128 130 V74 Z" fill={b} fillOpacity="0.7" />
          <path d="M168 130 L192 154 L236 104" strokeWidth="4.5" />
        </g>
      );
    }
    if (serviceId === "srv-env-digital-ehs") {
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
    if (serviceId === "srv-cns-medical") {
      return (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <rect x="125" y="54" width="150" height="156" rx="10" fill={b} fillOpacity="0.65" />
          <path d="M188 92 H212 V114 H234 V138 H212 V160 H188 V138 H166 V114 H188 Z" fill="#ffffff" fillOpacity="0.7" />
          <line x1="100" y1="210" x2="300" y2="210" />
        </g>
      );
    }
    if (serviceId === "srv-cns-oilgas") {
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
    if (serviceId === "srv-cns-mep") {
      return (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="165" cy="130" r="38" fill={b} fillOpacity="0.65" />
          <circle cx="165" cy="130" r="14" />
          <path d="M242 62 L216 132 H248 L226 202 L276 116 H244 Z" fill={b} fillOpacity="0.75" />
        </g>
      );
    }
    if (serviceId === "srv-cns-infrastructure") {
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
    if (serviceId === "srv-cns-industrial") {
      return (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M98 206 V116 L154 88 V116 L210 88 V116 L266 88 V206 Z" fill={b} fillOpacity="0.7" />
          <rect x="266" y="64" width="26" height="142" fill={b} fillOpacity="0.55" />
          <rect x="128" y="152" width="32" height="54" />
          <rect x="184" y="152" width="32" height="54" />
        </g>
      );
    }
    if (serviceId === "srv-cns-finishing") {
      return (
        <g fill="none" stroke={a} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M120 206 V108 C120 68 156 48 200 48 C244 48 280 68 280 108 V206 Z" fill={b} fillOpacity="0.6" />
          <line x1="200" y1="48" x2="200" y2="108" />
          <path d="M174 128 H226 L216 108 H184 Z" fill={b} />
          <rect x="148" y="168" width="104" height="38" rx="6" fill={b} fillOpacity="0.75" />
        </g>
      );
    }
    if (serviceId === "srv-cns-architectural" || serviceId === "srv-cns-structural") {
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
