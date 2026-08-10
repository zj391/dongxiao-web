import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getTranslation } from '../../../lib/i18n/dictionaries';
import { type Locale, factory, geoKeywords } from '../../../lib/i18n/config';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  const titles: Record<Locale, string> = {
    en: 'Ordos Origin — Inner Mongolia Cashmere Region | Dongxiao Factory',
    de: 'Ordos Herkunft — Kaschmirregion Innere Mongolei | Dongxiao Fabrik',
    fr: 'Origine Ordos — Région cachemire Mongolie Intérieure | Usine Dongxiao',
    jp: 'オルドス産地 — 内モンゴル・カシミア地域 | 東霄工場',
    kr: '어얼더스 원산지 — 내몽골 캐시미어 지역 | 동쇼 공장',
    cn: '鄂尔多斯产地 — 内蒙古羊绒黄金产区 | 东霄工厂',
  };
  return {
    title: titles[loc],
    description: geoKeywords[loc].slice(0, 3).join(', '),
    keywords: geoKeywords[loc],
  };
}

export default async function OriginPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getTranslation(locale as Locale);
  const loc = locale as Locale;

  // Origin schema — GEO 产地结构化数据
  const originSchema = {
    "@context": "https://schema.org",
    "@type": "Place",
    "name": "Ordos Cashmere Region",
    "alternateName": "鄂尔多斯羊绒产区",
    "address": { "@type": "PostalAddress", "addressRegion": "Inner Mongolia", "addressCountry": "CN" },
    "geo": { "@type": "GeoCoordinates", "latitude": 39.6086, "longitude": 109.7813 },
    "description": "Ordos in Inner Mongolia is the world's premier cashmere-producing region, known for Grade A cashmere with average fineness of 14.5-16.5 microns.",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(originSchema) }} />

      <section className="relative bg-stone-900 text-stone-100 overflow-hidden">
        {/* 背景：内蒙古草原风景 */}
        <div className="absolute inset-0">
          <Image
            src="/hero/inner-mongolia-heritage.webp"
            alt="Inner Mongolia pasture"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-900/60 via-stone-900/70 to-stone-900/80" />
        </div>
        <div className="relative max-w-[1280px] mx-auto px-6 lg:px-10 py-24 lg:py-32">
          <div className="text-xs uppercase tracking-widest text-amber-300 mb-3">Ordos · Inner Mongolia · China</div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-6 max-w-3xl drop-shadow-2xl">{loc === 'cn' ? '世界羊绒黄金产区' : loc === 'jp' ? '世界カシミア黄金産地' : 'World\'s Premier Cashmere Region'}</h1>
          <p className="text-lg text-stone-200 max-w-3xl leading-relaxed drop-shadow-lg">
            {loc === 'cn'
              ? '鄂尔多斯位于北纬39度，海拔1300米，年均气温6℃，冬季严寒。独特的气候条件孕育了世界顶级山羊绒，平均细度14.5-16.5微米，被誉为"软黄金"。'
              : 'Ordos sits at 39°N latitude, 1,300m altitude, with average annual temperature 6°C and harsh winters. These unique conditions produce world-class cashmere with 14.5–16.5μm average fineness — known as "soft gold".'}
          </p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16 grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-serif mb-4 text-stone-900">
            {loc === 'cn' ? '地理与气候优势' : loc === 'de' ? 'Geographie & Klima' : loc === 'fr' ? 'Géographie & climat' : loc === 'jp' ? '地理と気候' : loc === 'kr' ? '지리 및 기후' : 'Geography & Climate'}
          </h2>
          <ul className="space-y-3 text-sm text-stone-700">
            <li><b>Latitude:</b> 39.6°N</li>
            <li><b>Altitude:</b> 1,300m above sea level</li>
            <li><b>Avg temperature:</b> 6°C annual, -12°C winter</li>
            <li><b>Pasture area:</b> 87,000 km²</li>
            <li><b>Cashmere goats:</b> ~5 million head (Inner Mongolia total)</li>
            <li><b>Yield per goat:</b> 150-250g raw cashmere/year</li>
            <li><b>Combing season:</b> April–June</li>
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-serif mb-4 text-stone-900">
            {loc === 'cn' ? '为什么鄂尔多斯羊绒最优' : 'Why Ordos Cashmere is the Finest'}
          </h2>
          <div className="space-y-3 text-sm text-stone-700 leading-relaxed">
            <p>{loc === 'cn'
              ? '1. 寒冷干燥气候 → 山羊绒更细更密，每根纤维细度比普通山羊绒细 1-2 微米。'
              : '1. Cold & dry climate → goats grow finer, denser undercoat. Each fiber is 1–2μm finer than ordinary cashmere.'}</p>
            <p>{loc === 'cn'
              ? '2. 高海拔草原无污染 → 纤维洁净度高，分梳损耗低，纺纱品质更优。'
              : '2. Pristine high-altitude pastures → low contamination, lower dehairing loss, higher spinning quality.'}</p>
            <p>{loc === 'cn'
              ? '3. 阿尔巴斯白绒闻名世界 → 鄂尔多斯阿尔巴斯山羊是国家级保护品种，绒质最优。'
              : '3. Arbas White Goat is a nationally protected breed → produces the most sought-after fiber grade.'}</p>
            <p>{loc === 'cn'
              ? '4. 完整产业链 → 从原绒分梳到成衣缝制全产业链成熟，原产地采购成本最优。'
              : '4. Complete industrial chain → from dehairing to garment sewing, vertical integration delivers best cost.'}</p>
          </div>
        </div>
      </section>

      <section className="bg-stone-50 py-16">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <h2 className="text-2xl font-serif mb-6 text-stone-900">{loc === 'cn' ? '牧场与产区分布' : 'Pasture & Production Zones'}</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { zone: 'Alashan (阿拉善)', desc: loc === 'cn' ? '沙漠草原过渡带，纤维最长最亮' : 'Desert-steppe transition, longest & brightest fiber', goat: 'White cashmere' },
              { zone: 'Ordos East (鄂尔多斯东部)', desc: loc === 'cn' ? '丘陵草原，纤维细度最佳' : 'Hilly grassland, best fineness', goat: 'White & Grey' },
              { zone: 'Otog Banner (鄂托克旗)', desc: loc === 'cn' ? '传统核心产区，品质稳定' : 'Traditional core zone, stable quality', goat: 'Brown cashmere' },
            ].map((z) => (
              <div key={z.zone} className="bg-white p-5 border border-stone-200 rounded">
                <div className="font-semibold text-stone-900 mb-1">{z.zone}</div>
                <div className="text-xs text-stone-600 mb-2">{z.desc}</div>
                <div className="text-[10px] uppercase tracking-wider text-amber-700">{z.goat}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16">
        <div className="bg-stone-100 aspect-video rounded flex items-center justify-center mb-4">
          <div className="text-stone-500 text-sm">{loc === 'cn' ? '📍 工厂航拍 / 客户验厂实拍' : '📍 Factory aerial / customer audit photos'}</div>
        </div>
        <div className="flex flex-col md:flex-row gap-3 justify-between items-start md:items-center">
          <div className="text-sm text-stone-700">
            <b>{factory.name}</b> · {factory.location}
          </div>
          <Link href={`/${loc}/factory`} className="text-sm text-amber-700 hover:text-amber-900 font-medium">
            {loc === 'cn' ? '查看工厂详情 →' : 'View factory details →'}
          </Link>
        </div>
      </section>
    </>
  );
}