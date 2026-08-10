'use client';
import Link from 'next/link';
import { getTranslation } from '../../../lib/i18n/dictionaries';
import { type Locale, factory } from '../../../lib/i18n/config';

export default function Footer({ locale }: { locale: Locale }) {
  const t = getTranslation(locale);
  return (
    <footer className="bg-stone-900 text-stone-300 mt-20">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-stone-100 text-stone-900 flex items-center justify-center font-serif font-bold rounded-sm">东</div>
              <div className="font-semibold text-base text-white">Dongxiao Cashmere</div>
            </div>
            <p className="text-xs leading-relaxed text-stone-400 mb-5 max-w-xs">{t.footer.address}</p>
            <div className="flex flex-wrap gap-2">
              {['ISO 9001', 'OEKO-TEX 100', 'BSCI'].map((c) => (
                <span key={c} className="text-[10px] px-2.5 py-1 border border-stone-700 rounded-full text-stone-400">✓ {c}</span>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <div className="text-[10px] font-semibold tracking-[0.12em] uppercase text-stone-500 mb-4">{t.footer.quickLinks}</div>
            <ul className="space-y-2.5 text-sm">
              {[
                [t.nav.rawMaterial, `/${locale}/raw-material`],
                [t.nav.fabric, `/${locale}/fabric`],
                [t.nav.oem, `/${locale}/oem`],
                [t.nav.origin, `/${locale}/origin`],
                [t.nav.factory, `/${locale}/factory`],
                [t.nav.download, `/${locale}/downloads`],
                [t.nav.blog, `/${locale}/blog`],
              ].map(([label, href]) => (
                <li key={href}><Link href={href} className="text-stone-400 hover:text-white transition">{label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="text-[10px] font-semibold tracking-[0.12em] uppercase text-stone-500 mb-4">{t.footer.contact}</div>
            <ul className="space-y-2.5 text-sm text-stone-400">
              <li>📧 <a href={`mailto:${factory.email}`} className="hover:text-white transition">{factory.email}</a></li>
              <li>📱 {factory.whatsapp}</li>
              <li>💬 WeChat: {factory.wechatId}</li>
              <li>📍 {factory.location}</li>
            </ul>
            {/* 双 IM 二次曝光（footer 也必须有并列展示） */}
            <div className="flex gap-2 mt-4">
              <a href={`https://wa.me/${factory.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="flex-1 text-center text-[11px] py-2 bg-green-600 text-white rounded hover:bg-green-500 transition">WhatsApp</a>
              <a href={`weixin://`} className="flex-1 text-center text-[11px] py-2 bg-emerald-600 text-white rounded hover:bg-emerald-500 transition">WeChat</a>
            </div>
          </div>

          {/* Legal */}
          <div>
            <div className="text-[10px] font-semibold tracking-[0.12em] uppercase text-stone-500 mb-4">{t.footer.legal}</div>
            <ul className="space-y-2.5 text-sm text-stone-400">
              <li><Link href={`/${locale}/privacy`} className="hover:text-white transition">GDPR & Privacy Policy</Link></li>
              <li><Link href={`/${locale}/terms`} className="hover:text-white transition">B2B Business Terms</Link></li>
              <li><Link href={`/${locale}/faq`} className="hover:text-white transition">FAQ</Link></li>
              <li><Link href={`/${locale}/cookie-policy`} className="hover:text-white transition">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center gap-3 text-[11px] text-stone-500">
          <div>{t.footer.copyright}</div>
          <div className="flex gap-5">
            <Link href={`/${locale}/privacy`} className="hover:text-stone-300">Privacy</Link>
            <Link href={`/${locale}/terms`} className="hover:text-stone-300">Terms</Link>
            <Link href={`/${locale}/cookie-policy`} className="hover:text-stone-300">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}