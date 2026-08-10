import InquiryForm from '../components/InquiryForm';
import { type Locale, factory } from '../../../lib/i18n/config';

export default async function ContactPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ kind?: string }>;
}) {
  const { locale } = await params;
  const sp = await searchParams;
  const loc = locale as Locale;
  const kind = (sp.kind === 'raw-material' || sp.kind === 'fabric' || sp.kind === 'oem') ? sp.kind : 'raw-material';

  return (
    <>
      <section className="bg-stone-900 text-stone-100 py-16">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <h1 className="text-3xl md:text-5xl font-serif mb-3">
            {loc === 'cn' ? '联系我们 · 24 小时内回复' : loc === 'de' ? 'Kontakt' : loc === 'fr' ? 'Contact' : loc === 'jp' ? 'お問い合わせ' : loc === 'kr' ? '문의' : 'Contact Us'}
          </h1>
          <p className="text-stone-300 max-w-2xl">
            {loc === 'cn'
              ? '我们 24 小时内通过邮件回复所有询盘。紧急事务请 WhatsApp。'
              : 'We reply to all inquiries within 24 hours via email. For urgent matters, contact us on WhatsApp.'}
          </p>
          <div className="flex flex-wrap gap-6 mt-6 text-sm">
            <div>📧 <a href={`mailto:${factory.email}`} className="hover:text-amber-400">{factory.email}</a></div>
            <div>📱 {factory.whatsapp}</div>
            <div>💬 WeChat: {factory.wechatId}</div>
            <div>📍 {factory.location}</div>
          </div>
        </div>
      </section>
      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16">
        <InquiryForm kind={kind} locale={loc} />
      </section>
    </>
  );
}