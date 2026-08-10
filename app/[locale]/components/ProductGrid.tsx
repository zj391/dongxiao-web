'use client';
import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { type Locale } from '../../../lib/i18n/config';
import { CATEGORY_LABELS, type Product, productImageUrl } from '../../../lib/products';

const FILTERS = [
  { id: 'all', label_en: 'All Products' },
  { id: 'Hats', label_en: 'Cashmere Hats' },
  { id: 'Scarves', label_en: 'Cashmere Scarves' },
  { id: 'Sweaters', label_en: 'Cashmere Sweaters' },
  { id: 'Accessories', label_en: 'Cashmere Accessories' },
  { id: 'Yarn', label_en: 'Cashmere Yarn' },
];

export default function ProductGrid({ products, locale }: { products: Product[]; locale: Locale }) {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    let arr = filter === 'all' ? products : products.filter((p) => p.category === filter);
    if (search) {
      const s = search.toLowerCase();
      arr = arr.filter((p) => p.name.toLowerCase().includes(s) || p.code.toLowerCase().includes(s));
    }
    return arr;
  }, [filter, search, products]);

  const categoryLabel = (cat: string) => CATEGORY_LABELS[locale]?.[cat] || cat;

  return (
    <div>
      {/* 筛选栏 */}
      <div className="bg-white border border-stone-200 rounded-lg p-4 md:p-5 mb-8 sticky top-16 z-30 shadow-sm">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center">
          {/* 搜索框 */}
          <div className="relative flex-1 min-w-0">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            <input
              type="text"
              placeholder="Search by name or code (e.g. DX-SC-001)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-stone-300 rounded text-sm focus:outline-none focus:border-stone-900 transition"
            />
          </div>
          {/* 品类标签 */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              const count = f.id === 'all' ? products.length : products.filter((p) => p.category === f.id).length;
              return (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className={`px-3.5 py-2 text-xs uppercase tracking-wider rounded transition ${
                    active
                      ? 'bg-stone-900 text-white'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {CATEGORY_LABELS[locale]?.[f.id] || f.label_en} <span className="opacity-60">({count})</span>
                </button>
              );
            })}
          </div>
        </div>
        <div className="mt-3 text-xs text-stone-500">
          Showing <b className="text-stone-900">{filtered.length}</b> of {products.length} products · {categoryLabel(filter)}
        </div>
      </div>

      {/* 产品网格 */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-stone-500 text-sm">No products match your filter.</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} locale={locale} categoryLabel={categoryLabel} />
          ))}
        </div>
      )}
    </div>
  );
}

function ProductCard({ product, locale, categoryLabel }: { product: Product; locale: Locale; categoryLabel: (c: string) => string }) {
  const img = product.images?.[0] ? productImageUrl(product.images[0]) : '/products/mic/prod_000_00.webp';
  return (
    <Link
      href={`/${locale}/products/${product.code}`}
      className="group bg-white border border-stone-200 rounded-lg overflow-hidden hover:shadow-xl hover:border-stone-400 transition-all duration-300"
    >
      <div className="aspect-square bg-stone-100 relative overflow-hidden">
        <Image
          src={img}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-2 left-2 bg-white/95 backdrop-blur px-2 py-0.5 text-[10px] uppercase tracking-wider text-stone-700 rounded">
          {categoryLabel(product.category)}
        </div>
        {product.image_count > 1 && (
          <div className="absolute top-2 right-2 bg-stone-900/80 text-white text-[10px] px-2 py-0.5 rounded">
            +{product.image_count - 1}
          </div>
        )}
      </div>
      <div className="p-3.5">
        <div className="text-[10px] uppercase tracking-wider text-amber-700 font-medium mb-1">{product.code}</div>
        <div className="text-sm font-medium text-stone-900 line-clamp-2 leading-snug mb-2 group-hover:text-amber-700 transition-colors min-h-[2.5em]">
          {product.name}
        </div>
        <div className="flex items-end justify-between text-xs">
          <div className="text-stone-500">{product.micron}</div>
          <div className="text-stone-900 font-semibold">{product.price}</div>
        </div>
        <div className="mt-2 pt-2 border-t border-stone-100 text-[10px] text-stone-500 flex justify-between">
          <span>MOQ {product.moq}</span>
          <span>{product.lead}</span>
        </div>
      </div>
    </Link>
  );
}