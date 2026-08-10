import { getTranslation } from '../../../lib/i18n/dictionaries';
import { type Locale, factory } from '../../../lib/i18n/config';

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getTranslation(locale as Locale);
  return (
    <article className="max-w-3xl mx-auto px-6 py-16 prose prose-stone">
      <h1 className="font-serif text-3xl mb-2">GDPR & Privacy Policy</h1>
      <p className="text-xs text-stone-500 mb-6">Last updated: 2026-06-17 · {factory.name}</p>
      <p className="text-sm text-stone-700 leading-relaxed mb-4">
        {locale === 'cn' ? '东霄羊绒承诺遵守欧盟 GDPR 和其他地区隐私法规。本页面说明我们收集、使用和保护您个人数据的方式。' : 'Dongxiao Cashmere is committed to GDPR and regional privacy compliance. This page explains how we collect, use, and protect your personal data.'}
      </p>
      <h2 className="font-serif text-xl mt-8 mb-3">1. Data We Collect</h2>
      <ul className="text-sm text-stone-700 space-y-1">
        <li>Contact form submissions (company name, email, country, phone)</li>
        <li>Browsing analytics (pages visited, duration, country)</li>
        <li>Cookie preferences</li>
      </ul>
      <h2 className="font-serif text-xl mt-8 mb-3">2. How We Use Data</h2>
      <p className="text-sm text-stone-700">To respond to inquiries, improve our services, and (with consent) send marketing communications. We never sell your data to third parties.</p>
      <h2 className="font-serif text-xl mt-8 mb-3">3. Your Rights</h2>
      <p className="text-sm text-stone-700">Right to access, rectify, delete, restrict processing, data portability, and lodge a complaint with supervisory authority.</p>
      <h2 className="font-serif text-xl mt-8 mb-3">4. Contact</h2>
      <p className="text-sm text-stone-700">Email: {factory.email}</p>
    </article>
  );
}