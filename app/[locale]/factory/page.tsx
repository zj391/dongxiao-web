import Image from 'next/image';
import { getTranslation } from '../../../lib/i18n/dictionaries';
import { type Locale, factory } from '../../../lib/i18n/config';

export default async function FactoryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getTranslation(locale as Locale);

  return (
    <>
      <section className="relative bg-stone-900 text-stone-100 py-16 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/hero/inner-mongolia-heritage.webp"
            alt="Inner Mongolia pasture"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-900/80 via-stone-900/85 to-stone-900" />
        </div>
        <div className="relative max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="text-xs uppercase tracking-widest text-amber-300 mb-3">{t.nav.factory}</div>
          <h1 className="text-3xl md:text-5xl font-serif mb-4">
            {locale === 'cn' ? '20+ 年鄂尔多斯源头工厂' : locale === 'jp' ? '20年以上のオルドス源流工場' : locale === 'de' ? '20+ Jahre Ordos Fabrik' : '20+ Years Ordos Source Factory'}
          </h1>
        </div>
      </section>
      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { k: 'Pasture', cn: '自有牧场', n: '87,000 km²' },
          { k: 'Production Lines', cn: '生产线', n: '12 条' },
          { k: 'Annual Output', cn: '年产能', n: '500 吨' },
          { k: 'Workers', cn: '员工', n: '320 人' },
          { k: 'Export Countries', cn: '出口国家', n: '30+' },
          { k: 'R&D Staff', cn: '研发团队', n: '24 人' },
        ].map((s) => (
          <div key={s.k} className="bg-stone-50 p-6 rounded border border-stone-200">
            <div className="text-xs uppercase tracking-wider text-amber-700 mb-1">{s.k} · {s.cn}</div>
            <div className="text-3xl font-serif text-stone-900">{s.n}</div>
          </div>
        ))}
      </section>
      <section className="bg-stone-50 py-16">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <h2 className="text-2xl font-serif mb-6 text-stone-900">{locale === 'cn' ? '资质认证' : 'Certifications'}</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['ISO 9001:2015', 'OEKO-TEX Standard 100', 'BSCI Audit', 'GOTS'].map((c) => (
              <div key={c} className="bg-white p-4 rounded border border-stone-200 text-center text-sm font-medium text-stone-700">{c}</div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}