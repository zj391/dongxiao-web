import { getTranslation } from '../../../lib/i18n/dictionaries';
import { type Locale, factory } from '../../../lib/i18n/config';
import InquiryForm from './InquiryForm';

const TITLES = {
  'raw-material': {
    en: 'Cashmere Fiber (White / Grey / Brown) — Direct from Ordos Dehairing',
    de: 'Kaschmirfaser (Weiß / Grau / Braun) — Direkt aus Ordos',
    fr: 'Fibre de cachemire (Blanc / Gris / Brun) — Direct d\'Ordos',
    jp: 'カシミア繊維 (白/青/紫) — オルドス直結',
    kr: '캐시미어 섬유 (백/청/자) — 어얼더스 직송',
    cn: '山羊绒原料（白绒 / 青绒 / 紫绒）— 鄂尔多斯分梳厂直供',
  },
  fabric: {
    en: 'Cashmere Fabric — Worsted & Woolen, OEM Weaving',
    de: 'Kaschmirstoff — Kammgarn & Streichgarn',
    fr: 'Tissu cachemire — Peigné & Cardé',
    jp: 'カシミア生地 — 梳毛 & 紡毛',
    kr: '캐시미어 원단 — 소모 & 방모',
    cn: '羊绒精纺 / 粗纺面料 — OEM 织造',
  },
  oem: {
    en: 'Cashmere Garment OEM/ODM — Sweater, Coat, Skirt Manufacturing',
    de: 'Kaschmir-Bekleidung OEM/ODM',
    fr: 'Vêtements cachemire OEM/ODM',
    jp: 'カシミア製品 OEM/ODM',
    kr: '캐시미어 의류 OEM/ODM',
    cn: '羊绒成衣 OEM/ODM 代工',
  },
};

const BADGES = {
  'raw-material': 'B2B Raw Material',
  fabric: 'B2B Fabric',
  oem: 'B2B OEM/ODM',
};

export default async function BusinessLinePage({
  params,
  kind,
}: {
  params: Promise<{ locale: string }>;
  kind: 'raw-material' | 'fabric' | 'oem';
}) {
  const { locale } = await params;
  const loc = locale as Locale;
  const dict = getTranslation(loc);
  const line =
    kind === 'raw-material' ? dict.businessLines.raw :
    kind === 'fabric' ? dict.businessLines.fabric :
    dict.businessLines.garment;

  return (
    <>
      <section className="bg-stone-900 text-stone-100 py-16">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="text-xs uppercase tracking-widest text-amber-400 mb-3">{BADGES[kind]}</div>
          <h1 className="text-3xl md:text-5xl font-serif mb-4">{TITLES[kind][loc]}</h1>
          <p className="text-stone-300 max-w-3xl">{line.desc}</p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 py-12 grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-xl font-serif mb-4 text-stone-900">
            {loc === 'cn' ? '产品规格' : 'Specifications'}
          </h2>
          <ul className="space-y-2 text-sm text-stone-700">
            {line.items.map((it) => <li key={it} className="flex gap-2"><span className="text-amber-600">◆</span>{it}</li>)}
          </ul>
        </div>
        <div>
          <h2 className="text-xl font-serif mb-4 text-stone-900">{dict.common.moqNote}</h2>
          <div className="bg-stone-50 p-5 border border-stone-200 rounded text-sm space-y-2">
            <div><b>{loc === 'cn' ? '最低起订量' : 'MOQ'}:</b> {factory.moq} pcs / kg</div>
            <div><b>{loc === 'cn' ? '试样周期' : 'Sample lead time'}:</b> 7–10 days</div>
            <div><b>{loc === 'cn' ? '大货交期' : 'Bulk lead time'}:</b> 30–45 days</div>
            <div><b>{loc === 'cn' ? '付款方式' : 'Payment'}:</b> T/T 30% deposit, 70% before shipment</div>
            <div><b>{loc === 'cn' ? '出口条款' : 'Incoterms'}:</b> FOB Tianjin / CIF / DDP</div>
          </div>
        </div>
      </section>

      <section className="bg-stone-50 py-16">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <InquiryForm kind={kind} locale={loc} />
        </div>
      </section>
    </>
  );
}