import { getTranslation } from '../../../lib/i18n/dictionaries';
import { type Locale } from '../../../lib/i18n/config';

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getTranslation(locale as Locale);

  const qs = locale === 'cn' ? [
    { q: '最小起订量是多少？', a: '每个产品线 50 件/kg 起。混合订单 200 件以上即可。' },
    { q: '能做 OEM/ODM 吗？', a: '可以。我们支持来图来样定制，有 24 人研发团队，含意大利针织工艺师。' },
    { q: '生产周期多久？', a: '试样 7-10 天，大货 30-45 天（具体看数量和复杂度）。' },
    { q: '如何保证质量？', a: '全检 AQL 2.5 标准，OEKO-TEX 100 认证，可接受第三方验货（SGS/Intertek/BV）。' },
    { q: '能否寄样？', a: '可以。常规样品免费（运费买方付），定制样品按工艺复杂度收费。' },
    { q: '支付方式？', a: 'T/T 30% 定金 + 70% 尾款；5 万美元以上接受 L/C。' },
    { q: '可以验厂吗？', a: '欢迎。建议提前 2 周预约，可现场或视频验厂。' },
    { q: '出口资质？', a: '自营进出口权，可提供 CIQ、CO、Form A/E/F、RCEP 原产地证。' },
  ] : [
    { q: 'What is your MOQ?', a: '50 pieces/kg per product line. Mixed orders above 200pcs total.' },
    { q: 'Do you support OEM/ODM?', a: 'Yes. We accept designs/samples from clients. 24-person R&D team includes Italian knit technicians.' },
    { q: 'What is the lead time?', a: 'Sample 7-10 days. Bulk production 30-45 days depending on quantity and complexity.' },
    { q: 'How do you ensure quality?', a: 'AQL 2.5 inspection standard. OEKO-TEX 100 certified. Third-party inspection (SGS/Intertek/BV) welcomed.' },
    { q: 'Can you send samples?', a: 'Yes. Standard samples are free (freight collect); custom samples charged based on complexity.' },
    { q: 'What payment methods?', a: 'T/T 30% deposit + 70% balance. L/C accepted for orders above USD 50,000.' },
    { q: 'Can we audit the factory?', a: 'Welcome. Please book 2 weeks in advance. On-site or video audit available.' },
    { q: 'What export documents?', a: 'Self-managed import/export license. CIQ, CO, Form A/E/F, RCEP certificate available.' },
  ];

  return (
    <>
      <section className="bg-stone-900 text-stone-100 py-16">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <h1 className="text-3xl md:text-5xl font-serif mb-3">FAQ</h1>
        </div>
      </section>
      <section className="max-w-3xl mx-auto px-6 py-16 space-y-4">
        {qs.map((it, i) => (
          <details key={i} className="bg-white border border-stone-200 rounded p-5">
            <summary className="font-semibold text-stone-900 cursor-pointer">{it.q}</summary>
            <p className="mt-3 text-sm text-stone-700 leading-relaxed">{it.a}</p>
          </details>
        ))}
      </section>
    </>
  );
}