'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { type Locale } from '../../../../lib/i18n/config';
import { type Product, productImageUrl } from '../../../../lib/products';
import InquiryForm from '../../components/InquiryForm';

export default function ProductDetailClient({ product, related, locale }: { product: Product; related: Product[]; locale: Locale }) {
  const [activeImg, setActiveImg] = useState(0);
  const imgs = product.images?.length ? product.images.map(productImageUrl) : [];
  const mainImg = imgs[activeImg] || '/products/mic/prod_000_00.webp';

  return (
    <>
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10 py-8">
        {/* 面包屑 */}
        <nav className="text-xs text-stone-500 mb-6">
          <Link href={`/${locale}`} className="hover:text-stone-900">Home</Link>
          <span className="mx-2">/</span>
          <Link href={`/${locale}/products`} className="hover:text-stone-900">Products</Link>
          <span className="mx-2">/</span>
          <span className="text-stone-900">{product.code}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          {/* 图片区 */}
          <div>
            <div className="aspect-square bg-stone-100 rounded-lg overflow-hidden relative mb-3 group">
              <Image
                src={mainImg}
                alt={product.name}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
              <div className="absolute top-3 left-3 bg-white/95 backdrop-blur px-2.5 py-1 text-[10px] uppercase tracking-wider text-stone-700 rounded">
                {product.category}
              </div>
            </div>
            {imgs.length > 1 && (
              <div className="grid grid-cols-5 gap-2">
                {imgs.map((src, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`aspect-square bg-stone-100 rounded overflow-hidden border-2 transition ${
                      i === activeImg ? 'border-stone-900' : 'border-transparent hover:border-stone-300'
                    }`}
                  >
                    <Image src={src} alt={`${product.name} ${i + 1}`} width={200} height={200} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 信息区 */}
          <div>
            <div className="text-xs uppercase tracking-widest text-amber-700 font-medium mb-2">SKU: {product.code}</div>
            <h1 className="text-3xl md:text-4xl font-serif text-stone-900 mb-4 leading-tight">{product.name}</h1>

            <div className="flex items-baseline gap-3 mb-6 pb-6 border-b border-stone-200">
              <div className="text-2xl font-serif text-stone-900">{product.price}</div>
              <div className="text-xs text-stone-500">FOB Tianjin · bulk pricing</div>
            </div>

            <p className="text-sm text-stone-700 leading-relaxed mb-6">{product.desc}</p>

            {/* 规格表 */}
            <div className="bg-stone-50 border border-stone-200 rounded-lg overflow-hidden mb-6">
              <table className="w-full text-sm">
                <tbody>
                  {[
                    ['Material', product.material],
                    ['Fiber Grade', product.micron],
                    ['Weight', product.weight || 'See specification'],
                    ['Colors', product.colors],
                    ['MOQ', product.moq],
                    ['Sample Lead Time', product.sample_time],
                    ['Bulk Lead Time', product.lead],
                    ['Target Users', product.target_users],
                  ].map(([k, v]) => v && (
                    <tr key={k} className="border-b border-stone-200 last:border-0">
                      <td className="px-4 py-2.5 text-stone-600 bg-stone-100/50 w-1/3">{k}</td>
                      <td className="px-4 py-2.5 text-stone-900">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-3 mb-4">
              <Link
                href={`/${locale}/contact?kind=oem&product=${product.code}`}
                className="flex-1 text-center px-6 py-3.5 bg-stone-900 text-white text-sm font-semibold uppercase tracking-wider hover:bg-stone-700 transition rounded"
              >
                Request Bulk Quote →
              </Link>
              <Link
                href={`/${locale}/contact?kind=oem&product=${product.code}&action=sample`}
                className="flex-1 text-center px-6 py-3.5 border border-stone-900 text-stone-900 text-sm font-medium uppercase tracking-wider hover:bg-stone-100 transition rounded"
              >
                Request Sample
              </Link>
            </div>

            {/* Tags */}
            {product.tags && (
              <div className="flex flex-wrap gap-2 mt-4">
                {product.tags.replace(/"/g, '').split(',').map((t) => t.trim()).filter(Boolean).slice(0, 6).map((t) => (
                  <span key={t} className="text-[10px] px-2.5 py-1 bg-stone-100 text-stone-600 rounded-full">{t}</span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 询盘表单 */}
        <section className="mb-16">
          <InquiryForm kind="oem" locale={locale} />
        </section>

        {/* 相关产品 */}
        {related.length > 0 && (
          <section>
            <div className="text-xs uppercase tracking-widest text-amber-700 mb-2">Related Products</div>
            <h2 className="text-2xl font-serif mb-6 text-stone-900">You May Also Like</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {related.map((p) => (
                <Link key={p.id} href={`/${locale}/products/${p.code}`} className="group bg-white border border-stone-200 rounded-lg overflow-hidden hover:shadow-lg transition">
                  <div className="aspect-square bg-stone-100 relative">
                    <Image src={productImageUrl(p.images[0])} alt={p.name} fill sizes="25vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-3">
                    <div className="text-[10px] text-amber-700 uppercase tracking-wider">{p.code}</div>
                    <div className="text-xs text-stone-900 line-clamp-2 leading-snug">{p.name}</div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}