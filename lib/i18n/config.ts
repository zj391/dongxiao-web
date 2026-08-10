// 6 国语言配置 — 强制子目录结构
export const SITE_URL = "https://www.erdosdx.com";
export const locales = ["en", "de", "fr", "jp", "kr", "cn"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  de: "Deutsch",
  fr: "Français",
  jp: "日本語",
  kr: "한국어",
  cn: "中文",
};

export const localeFlags: Record<Locale, string> = {
  en: "🇺🇸",
  de: "🇩🇪",
  fr: "🇫🇷",
  jp: "🇯🇵",
  kr: "🇰🇷",
  cn: "🇨🇳",
};

// hreflang 映射 — 告诉搜索引擎每种语言对应的页面
export const hreflangMap: Record<Locale, string> = {
  en: "en",
  de: "de",
  fr: "fr",
  jp: "ja",
  kr: "ko",
  cn: "zh-CN",
};

// 各语言独立 GEO 关键词 — 注入到 metadata 和页面
export const geoKeywords: Record<Locale, string[]> = {
  en: [
    "Ordos cashmere manufacturer",
    "Inner Mongolia cashmere factory",
    "cashmere raw material wholesale",
    "Europe cashmere supplier",
    "cashmere OEM factory China",
    "dehaired cashmere fiber supplier",
  ],
  de: [
    "Kaschmir Hersteller China",
    "Kaschmir Großhandel",
    "Kaschmir Fabrik Innere Mongolei",
    "Kaschmir Garn Lieferant",
    "Kaschmir Pullover OEM",
  ],
  fr: [
    "fabricant cachemire Chine",
    "cachemire Mongolie Intérieure",
    "fournisseur cachemire en gros",
    "fil cachemire OEM",
    "cachemire matière première",
  ],
  jp: [
    "カシミア工場 中国",
    "内モンゴル カシミア",
    "カシミア 卸売",
    "カシミア糸 メーカー",
    "カシミヤ OEM",
  ],
  kr: [
    "캐시미어 공장 중국",
    "내몽골 캐시미어",
    "캐시미어 도매",
    "캐시미어 원사 공급",
    "캐시미어 OEM",
  ],
  cn: [
    "鄂尔多斯羊绒源头工厂",
    "内蒙古羊绒原料基地",
    "羊绒纱线出口工厂",
    "羊绒 OEM 代工厂",
    "山羊绒分梳厂家",
  ],
};

// 每语言独立 TDK — 完整 Title/Description/Keywords
export const seoMeta: Record<Locale, { title: string; description: string; keywords: string[] }> = {
  en: {
    title: "Dongxiao Cashmere — Ordos Inner Mongolia Cashmere Factory Direct | OEM/ODM",
    description: "Source premium Grade A cashmere directly from Ordos, Inner Mongolia. White/Grey/Brown cashmere fiber, worsted & woolen fabric, OEM sweater & coat manufacturing. MOQ 50pcs. Factory direct, no middleman.",
    keywords: geoKeywords.en,
  },
  de: {
    title: "Dongxiao Kaschmir — Fabrik in Ordos Innere Mongolei | OEM/ODM Großhandel",
    description: "Premium Kaschmir direkt aus Ordos, Innere Mongolei. Weiß/Grau/Braun Kaschmirfaser, Kammgarn & Streichgarn, OEM Pullover & Mantel. MOQ 50 Stk. Fabrik direkt, ohne Zwischenhändler.",
    keywords: geoKeywords.de,
  },
  fr: {
    title: "Dongxiao Cachemire — Usine d'Ordos Mongolie Intérieure | OEM/ODM",
    description: "Cachemire premium directement d'Ordos, Mongolie Intérieure. Fibre de cachemire blanc/gris/brun, tissu peigné & cardé, OEM pull & manteau. MOQ 50 pièces. Usine directe, sans intermédiaire.",
    keywords: geoKeywords.fr,
  },
  jp: {
    title: "東霄カシミヤ — 内モンゴル・オルドス工場直送 | OEM/ODM 卸売",
    description: "内モンゴル・オルドス産プレミアムカシミヤを工場直送。白/青/紫カシミヤ繊維、梳毛/紡毛、OEM セーター・コート。MOQ 50枚。工場直接、中間業者なし。",
    keywords: geoKeywords.jp,
  },
  kr: {
    title: "동쇼 캐시미어 — 내몽골 어얼더스 공장 직송 | OEM/ODM 도매",
    description: "내몽골 어얼더스산 프리미엄 캐시미어 공장 직송. 백/청/자 캐시미어 섬유, 소모/방모, OEM 스웨터·코트. MOQ 50개. 공장 직접, 중간상 없음.",
    keywords: geoKeywords.kr,
  },
  cn: {
    title: "东霄羊绒 — 鄂尔多斯内蒙古源头工厂 | OEM/ODM 代工出口",
    description: "鄂尔多斯产地白绒/青绒/紫绒原料、精纺/粗纺面料、羊绒大衣/衫/裙 OEM 代工。MOQ 50件起。自有牧场，源头工厂直供，无中间商。",
    keywords: geoKeywords.cn,
  },
};

// 工厂信息 — 所有页面共用
export const factory = {
  name: "Dongxiao Cashmere",
  location: "Ordos, Inner Mongolia, China",
  whatsapp: "+86-188-XXXX-XXXX", // TODO: 用户填真实号码
  wechatId: "dongxiao_cashmere", // TODO: 用户填真实微信号
  email: "sales@erdosdx.com",
  moq: 50,
};