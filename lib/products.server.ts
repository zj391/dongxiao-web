// 服务端专用 — 文件系统读取
import { promises as fs } from 'fs';
import path from 'path';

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

let cache: Product[] | null = null;

export async function getAllProducts(): Promise<Product[]> {
  if (cache) return cache;
  const file = path.join(process.cwd(), 'all_products_data.json');
  const raw = await fs.readFile(file, 'utf-8');
  cache = JSON.parse(raw);
  return cache!;
}

export async function getProductsByCategory(category: string): Promise<Product[]> {
  const all = await getAllProducts();
  if (category === 'all') return all;
  return all.filter((p) => p.category === category);
}

export async function getProductByCode(code: string): Promise<Product | null> {
  const all = await getAllProducts();
  return all.find((p) => p.code === code) ?? null;
}

export async function getCategories(): Promise<{ name: string; count: number }[]> {
  const all = await getAllProducts();
  const map: Record<string, number> = {};
  for (const p of all) {
    map[p.category] = (map[p.category] || 0) + 1;
  }
  return Object.entries(map).map(([name, count]) => ({ name, count }));
}