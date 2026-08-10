import Link from 'next/link';
import Image from 'next/image';
import InquiryForm from './components/InquiryForm';
import { getTranslation } from '../../lib/i18n/dictionaries';
import { type Locale, factory } from '../../lib/i18n/config';
import { getAllProducts } from '../../lib/products.server';
import { productImageUrl, CATEGORY_LABELS } from '../../lib/products';

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getTranslation(locale as Locale);
  const loc = locale as Locale;
  const allProducts = await getAllProducts();
  // 取 8 个有图的不同 SKU 当 featured
  const featured = allProducts.filter((p) => p.images?.length > 0).slice(0, 8);

  return (
    <>
      {/* Hero — B2B 工厂风，强产地背书 */}
      <section className="relative bg-stone-900 text-stone-100 overflow-hidden">
        {/* 背景大图：羊绒产品奢华场景 */}
        <div className="absolute inset-0">
          <Image
            src="/hero/hero-cashmere.webp"
            alt="Premium cashmere products"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          {/* 暗色蒙版，让白字可读 */}
          <div className="absolute inset-0 bg-gradient-to-r from-stone-900/90 via-stone-900/70 to-stone-900/40" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_50%,rgba(217,178,109,0.2),transparent_60%)]" />
        </div>
        <div className="relative max-w-[1280px] mx-auto px-6 lg:px-10 py-24 lg:py-32">
          <div className="grid lg:grid-cols-5 gap-12 items-center">
            <div className="lg:col-span-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 border border-amber-500/40 rounded-full text-xs uppercase tracking-widest text-amber-300 bg-stone-900/30 backdrop-blur">
                <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
                {factory.location}
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-tight mb-6 drop-shadow-2xl">{t.hero.title}</h1>
              <p className="text-base md:text-lg text-stone-200 leading-relaxed mb-8 max-w-2xl drop-shadow-lg">{t.hero.subtitle}</p>
              <div className="flex flex-wrap gap-3 mb-12">
                <Link href={`/${loc}/products`} className="px-7 py-3.5 bg-amber-500 text-stone-900 text-sm font-semibold uppercase tracking-wider hover:bg-amber-400 transition rounded inline-flex items-center gap-2 shadow-xl">
                  {t.hero.ctaQuote} →
                </Link>
                <a href={`https://wa.me/${factory.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="px-7 py-3.5 border-2 border-white/80 bg-stone-900/30 backdrop-blur hover:bg-white hover:text-stone-900 text-white text-sm font-medium uppercase tracking-wider transition rounded shadow-xl">
                  {t.hero.ctaWhatsapp}
                </a>
              </div>
              <div className="flex flex-wrap gap-6 text-xs uppercase tracking-widest text-stone-200">
                <span className="flex items-center gap-1.5">✓ {t.hero.badge1}</span>
                <span className="flex items-center gap-1.5">✓ {t.hero.badge2}</span>
                <span className="flex items-center gap-1.5">✓ {t.hero.badge3}</span>
              </div>
            </div>

            {/* 装饰：3 张真实产品图叠加 */}
            <div className="hidden lg:block lg:col-span-2 relative h-[420px]">
              {featured.slice(0, 3).map((p, i) => (
                <div
                  key={p.id}
                  className="absolute w-44 h-44 rounded-lg overflow-hidden border-2 border-white/30 shadow-2xl bg-stone-800"
                  style={{
                    top: i === 0 ? '0%' : i === 1 ? '40%' : '20%',
                    left: i === 0 ? '10%' : i === 1 ? '50%' : '20%',
                    transform: `rotate(${i === 0 ? -6 : i === 1 ? 4 : 8}deg)`,
                    zIndex: 3 - i,
                  }}
                >
                  <Image src={productImageUrl(p.images[0])} alt={p.name} width={200} height={200} className="w-full h-full object-cover" />
                </div>
              ))}
              <div className="absolute bottom-2 right-2 bg-white/10 backdrop-blur border border-white/30 px-3 py-1.5 rounded text-xs text-stone-100">
                {loc === 'cn' ? '591 款现货 · 源头直供' : '591 SKU · Direct from Factory'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 三大业务线 */}
      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20">
        <div className="text-center mb-12">
          <div className="text-xs uppercase tracking-widest text-amber-700 mb-2">B2B Core Lines</div>
          <h2 className="text-3xl md:text-4xl font-serif text-stone-900">{t.businessLines.title}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { key: 'raw' as const, href: `/${loc}/raw-material`, kind: 'raw-material' as const, formBtn: `/${loc}/contact?kind=raw-material` },
            { key: 'fabric' as const, href: `/${loc}/fabric`, kind: 'fabric' as const, formBtn: `/${loc}/contact?kind=fabric` },
            { key: 'garment' as const, href: `/${loc}/oem`, kind: 'oem' as const, formBtn: `/${loc}/contact?kind=oem` },
          ].map(({ key, href, formBtn }) => {
            const line = t.businessLines[key];
            return (
              <div key={key} className="group bg-stone-50 hover:bg-white border border-stone-200 hover:border-stone-400 transition p-7 rounded">
                <h3 className="text-xl font-serif text-stone-900 mb-2">{line.title}</h3>
                <p className="text-sm text-stone-600 mb-4 leading-relaxed">{line.desc}</p>
                <ul className="space-y-1.5 mb-6 text-xs text-stone-700">
                  {line.items.map((it) => <li key={it} className="flex gap-2"><span className="text-amber-600">◆</span>{it}</li>)}
                </ul>
                <div className="flex gap-2">
                  <Link href={href} className="text-xs px-3 py-2 border border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-white transition rounded">
                    {t.common.learnMore}
                  </Link>
                  <Link href={formBtn} className="text-xs px-3 py-2 bg-amber-500 text-stone-900 hover:bg-amber-400 transition rounded font-medium">
                    {t.common.sendInquiry}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 工厂实力 */}
      <section className="bg-stone-50 py-20">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="text-center mb-12">
            <div className="text-xs uppercase tracking-widest text-amber-700 mb-2">Why Dongxiao</div>
            <h2 className="text-3xl md:text-4xl font-serif text-stone-900">{t.strength.title}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.strength.items.map((it, i) => (
              <div key={i} className="bg-white p-6 rounded border border-stone-200">
                <div className="text-amber-600 font-serif text-2xl mb-2">0{i + 1}</div>
                <h3 className="font-semibold text-stone-900 mb-2">{it.title}</h3>
                <p className="text-sm text-stone-600 leading-relaxed">{it.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products — 8 个真实产品图 */}
      <section className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-3">
          <div>
            <div className="text-xs uppercase tracking-widest text-amber-700 mb-2">{loc === 'cn' ? '精选产品 · 591 款现货' : 'Featured · 591 SKU in Stock'}</div>
            <h2 className="text-3xl md:text-4xl font-serif text-stone-900">
              {loc === 'cn' ? '鄂尔多斯源头工厂出品' : 'Ordos Source Factory Picks'}
            </h2>
          </div>
          <Link href={`/${loc}/products`} className="text-sm text-amber-700 hover:text-amber-900 font-medium">
            {loc === 'cn' ? '查看全部 591 款 →' : loc === 'de' ? 'Alle 591 Produkte ansehen →' : 'View all 591 products →'}
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {featured.map((p) => (
            <Link key={p.id} href={`/${loc}/products/${p.code}`} className="group bg-white border border-stone-200 rounded-lg overflow-hidden hover:shadow-xl hover:border-stone-400 transition-all duration-300">
              <div className="aspect-square bg-stone-100 relative overflow-hidden">
                <Image
                  src={productImageUrl(p.images[0])}
                  alt={p.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2 left-2 bg-white/95 backdrop-blur px-2 py-0.5 text-[10px] uppercase tracking-wider text-stone-700 rounded">
                  {CATEGORY_LABELS[loc]?.[p.category] || p.category}
                </div>
              </div>
              <div className="p-3.5">
                <div className="text-[10px] uppercase tracking-wider text-amber-700 font-medium mb-1">{p.code}</div>
                <div className="text-sm font-medium text-stone-900 line-clamp-2 leading-snug mb-2 group-hover:text-amber-700 transition-colors min-h-[2.5em]">{p.name}</div>
                <div className="flex items-end justify-between text-xs">
                  <div className="text-stone-500">{p.micron}</div>
                  <div className="text-stone-900 font-semibold">{p.price}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 询盘 CTA — 默认 raw-material 表单 */}
      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20">
        <InquiryForm kind="raw-material" locale={loc} />
      </section>
    </>
  );
}