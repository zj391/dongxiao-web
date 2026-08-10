import { getTranslation } from '../../../lib/i18n/dictionaries';
import { type Locale, factory } from '../../../lib/i18n/config';

export default async function DownloadsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getTranslation(locale as Locale);

  // 阶段 1：列占位文件，强制留资
  const docs = [
    { title: 'Cashmere Fiber Specification Sheet 2026', size: '2.1 MB', type: 'PDF' },
    { title: 'Cashmere Fabric Catalog (Worsted + Woolen)', size: '8.5 MB', type: 'PDF' },
    { title: 'OEM/ODM Garment Manufacturing Guide', size: '5.2 MB', type: 'PDF' },
    { title: 'MOQ & Lead Time Reference', size: '0.8 MB', type: 'PDF' },
    { title: 'Export Documentation Sample (CIQ, CO, B/L)', size: '1.4 MB', type: 'ZIP' },
  ];

  return (
    <>
      <section className="bg-stone-900 text-stone-100 py-16">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <h1 className="text-3xl md:text-5xl font-serif mb-3">{t.nav.download}</h1>
          <p className="text-stone-300 max-w-2xl">
            {locale === 'cn' ? '下载产品目录、规格书、出口单据样本。请填写下方表单获取下载链接。' : 'Download product catalog, specifications, export doc samples. Fill the form below to get download links.'}
          </p>
        </div>
      </section>
      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-3">
            {docs.map((d) => (
              <div key={d.title} className="bg-white border border-stone-200 rounded p-5 flex items-center justify-between hover:border-stone-400 transition">
                <div>
                  <div className="text-sm font-semibold text-stone-900">{d.title}</div>
                  <div className="text-xs text-stone-500 mt-0.5">{d.type} · {d.size}</div>
                </div>
                <button className="text-xs px-4 py-2 bg-stone-900 text-white hover:bg-stone-700 rounded">
                  🔒 {locale === 'cn' ? '解锁下载' : 'Unlock'}
                </button>
              </div>
            ))}
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded p-6">
            <h3 className="font-semibold text-stone-900 mb-2">{locale === 'cn' ? '填写资料获取下载' : 'Fill form to download'}</h3>
            <p className="text-xs text-stone-600 mb-3">
              {locale === 'cn' ? '提交后我们将通过邮件发送所有文档的下载链接。' : 'After submission, we\'ll email you all download links.'}
            </p>
            <div className="text-xs text-stone-700 space-y-2">
              <input placeholder={t.form.fields.company} className="w-full px-3 py-2 border border-stone-300 rounded text-sm" />
              <input placeholder={t.form.fields.email} className="w-full px-3 py-2 border border-stone-300 rounded text-sm" />
              <input placeholder={t.form.fields.country} className="w-full px-3 py-2 border border-stone-300 rounded text-sm" />
              <button className="w-full py-2 bg-amber-500 hover:bg-amber-400 text-stone-900 font-medium text-sm rounded">{t.form.submit}</button>
            </div>
            <p className="text-[10px] text-stone-500 mt-2">{t.form.privacy}</p>
          </div>
        </div>
      </section>
    </>
  );
}