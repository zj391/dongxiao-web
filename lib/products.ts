// 客户端安全 — 不依赖 fs
export type Product = {
  id: string;
  category: string;
  name: string;
  code: string;
  price: string;
  moq: string;
  material: string;
  micron: string;
  weight: string;
  lead: string;
  sample_time: string;
  colors: string;
  target_users: string;
  tags: string;
  desc: string;
  brim?: string;
  crown?: string;
  image_count: number;
  images: string[];
};

export function productImageUrl(filename: string): string {
  return `/products/mic/${filename}`;
}

export const CATEGORY_LABELS: Record<string, Record<string, string>> = {
  en: { Hats: 'Cashmere Hats', Scarves: 'Cashmere Scarves', Accessories: 'Cashmere Accessories', Sweaters: 'Cashmere Sweaters', Yarn: 'Cashmere Yarn' },
  de: { Hats: 'Kaschmir-Hüte', Scarves: 'Kaschmir-Schals', Accessories: 'Kaschmir-Accessoires', Sweaters: 'Kaschmir-Pullover', Yarn: 'Kaschmir-Garn' },
  fr: { Hats: 'Bonnets cachemire', Scarves: 'Écharpes cachemire', Accessories: 'Accessoires cachemire', Sweaters: 'Pulls cachemire', Yarn: 'Fil cachemire' },
  jp: { Hats: 'カシミア帽子', Scarves: 'カシミアスカーフ', Accessories: 'カシミア小物', Sweaters: 'カシミアセーター', Yarn: 'カシミア糸' },
  kr: { Hats: '캐시미어 모자', Scarves: '캐시미어 스카프', Accessories: '캐시미어 액세서리', Sweaters: '캐시미어 스웨터', Yarn: '캐시미어 원사' },
  cn: { Hats: '羊绒帽', Scarves: '羊绒围巾', Accessories: '羊绒配饰', Sweaters: '羊绒衫', Yarn: '羊绒纱线' },
};