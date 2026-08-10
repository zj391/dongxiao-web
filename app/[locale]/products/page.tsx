import type { Metadata } from 'next';
import Image from 'next/image';
import { getAllProducts, getCategories } from '../../../lib/products.server';
import { CATEGORY_LABELS } from '../../../lib/products';
import { type Locale } from '../../../lib/i18n/config';
import ProductGrid from '../components/ProductGrid';

export const metadata: Metadata = {
  title: 'Cashmere Products Catalog — 591 SKU | Ordos Factory Direct',
  description: 'Browse 591 cashmere products: hats, scarves, sweaters, accessories, yarn. Direct from Ordos factory. OEM/ODM welcome, MOQ from 50pcs.',
};

export default async function ProductsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const loc = locale as Locale;
  const products = await getAllProducts();
  const cats = await getCategories();

  return (
    <>
      <section className="relative bg-stone-900 text-stone-100 py-14 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/hero/hero-cashmere.webp"
            alt="Cashmere products"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-900/80 via-stone-900/70 to-stone-900/60" />
        </div>
        <div className="relative max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="text-xs uppercase tracking-widest text-amber-400 mb-2">B2B Catalog · {loc === 'cn' ? '591 款现货' : '591 SKU Available'}</div>
              <h1 className="text-4xl md:text-5xl font-serif mb-3">
                {loc === 'cn' ? '羊绒产品目录' : loc === 'de' ? 'Kaschmir-Produktkatalog' : loc === 'fr' ? 'Catalogue produits' : loc === 'jp' ? 'カシミア製品カタログ' : loc === 'kr' ? '캐시미어 제품 카탈로그' : 'Cashmere Product Catalog'}
              </h1>
              <p className="text-stone-300 max-w-2xl">
                {loc === 'cn'
                  ? '鄂尔多斯源头工厂直供，含帽/围巾/衫/配饰/纱线五大品类。支持来图来样定制 OEM/ODM。'
                  : 'Direct from Ordos source factory — hats, scarves, sweaters, accessories, yarn. Custom OEM/ODM available.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {cats.map((c) => (
                <div key={c.name} className="bg-stone-800 border border-stone-700 px-3 py-1.5 rounded text-xs">
                  <span className="text-stone-400 mr-1.5">{CATEGORY_LABELS[loc]?.[c.name] || c.name}</span>
                  <span className="text-amber-400 font-semibold">{c.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10 py-10">
        <ProductGrid products={products} locale={loc} />
      </section>
    </>
  );
}