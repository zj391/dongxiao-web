import { getTranslation } from '../../../lib/i18n/dictionaries';
import { type Locale } from '../../../lib/i18n/config';

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getTranslation(locale as Locale);

  // 阶段 1：3 篇占位博客（阶段 2 接 AI 内容自动生成）
  const posts = [
    { title: locale === 'cn' ? '如何区分羊绒与羊毛：采购商完全指南' : 'How to Tell Cashmere from Wool: Complete Guide', date: '2026-06-10', tag: locale === 'cn' ? '原料知识' : 'Fiber Knowledge' },
    { title: locale === 'cn' ? '鄂尔多斯羊绒为何优于其他产区' : 'Why Ordos Cashmere is the Best', date: '2026-05-22', tag: locale === 'cn' ? '产地' : 'Origin' },
    { title: locale === 'cn' ? 'OEM 羊绒大衣代工：从设计到交货全流程' : 'OEM Cashmere Coat Manufacturing Workflow', date: '2026-05-05', tag: 'OEM/ODM' },
  ];

  return (
    <>
      <section className="bg-stone-900 text-stone-100 py-16">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <h1 className="text-3xl md:text-5xl font-serif mb-3">{t.nav.blog}</h1>
          <p className="text-stone-300">
            {locale === 'cn' ? '羊绒行业知识、采购指南、产地资讯。' : 'Cashmere industry knowledge, sourcing guides, origin news.'}
          </p>
        </div>
      </section>
      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16 grid md:grid-cols-3 gap-6">
        {posts.map((p, i) => (
          <article key={i} className="bg-white border border-stone-200 rounded overflow-hidden hover:shadow-lg transition">
            <div className="aspect-video bg-gradient-to-br from-stone-200 to-stone-400" />
            <div className="p-5">
              <div className="text-[10px] uppercase tracking-wider text-amber-700 mb-2">{p.tag} · {p.date}</div>
              <h3 className="text-lg font-serif text-stone-900 mb-3">{p.title}</h3>
              <a href="#" className="text-sm text-amber-700 hover:text-amber-900">{t.common.readMore} →</a>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}