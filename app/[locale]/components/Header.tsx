'use client';
import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { getTranslation } from '../../../lib/i18n/dictionaries';
import { locales, localeNames, localeFlags, type Locale, factory } from '../../../lib/i18n/config';

// 商务深色 Footer — B2B 工厂风
export default function Header({ locale }: { locale: Locale }) {
  const t = getTranslation(locale);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const params = useParams();
  // 用当前路径（去掉 locale 前缀）来生成其他语言链接
  const pathWithoutLocale = typeof window !== 'undefined'
    ? window.location.pathname.replace(/^\/(en|de|fr|jp|kr|cn)/, '') || '/'
    : '/';

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-neutral-200 shadow-sm">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href={`/${locale}`} className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 bg-stone-900 text-white flex items-center justify-center font-serif font-bold text-sm rounded-sm">东</div>
          <div className="hidden sm:block">
            <div className="font-semibold text-sm tracking-wide text-stone-900">Dongxiao Cashmere</div>
            <div className="text-[10px] uppercase tracking-widest text-stone-500">Ordos · Inner Mongolia</div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-7 text-sm text-stone-700">
          <Link href={`/${locale}`} className="hover:text-stone-900 transition">{t.nav.home}</Link>
          <Link href={`/${locale}/products`} className="hover:text-stone-900 transition">{t.nav.products}</Link>
          <Link href={`/${locale}/origin`} className="hover:text-stone-900 transition">{t.nav.origin}</Link>
          <Link href={`/${locale}/raw-material`} className="hover:text-stone-900 transition">{t.nav.rawMaterial}</Link>
          <Link href={`/${locale}/fabric`} className="hover:text-stone-900 transition">{t.nav.fabric}</Link>
          <Link href={`/${locale}/oem`} className="hover:text-stone-900 transition">{t.nav.oem}</Link>
          <Link href={`/${locale}/factory`} className="hover:text-stone-900 transition">{t.nav.factory}</Link>
          <Link href={`/${locale}/blog`} className="hover:text-stone-900 transition">{t.nav.blog}</Link>
          <Link href={`/${locale}/contact`} className="hover:text-stone-900 transition">{t.nav.contact}</Link>
        </nav>

        {/* Right cluster */}
        <div className="flex items-center gap-3">
          {/* Language switcher */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1.5 px-3 h-9 border border-neutral-300 rounded text-xs text-stone-700 hover:border-stone-500 transition"
              aria-label="Switch language"
            >
              <span>{localeFlags[locale]}</span>
              <span className="uppercase">{locale}</span>
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg>
            </button>
            {langOpen && (
              <div className="absolute right-0 mt-2 w-44 bg-white border border-neutral-200 rounded shadow-lg overflow-hidden z-50">
                {locales.map((l) => (
                  <Link
                    key={l}
                    href={`/${l}${pathWithoutLocale}`}
                    onClick={() => setLangOpen(false)}
                    className={`flex items-center gap-2 px-3 py-2 text-sm hover:bg-stone-50 transition ${l === locale ? 'bg-stone-50 font-medium' : ''}`}
                  >
                    <span>{localeFlags[l]}</span>
                    <span>{localeNames[l]}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* CTA */}
          <Link
            href={`/${locale}/contact`}
            className="hidden md:inline-flex items-center px-4 h-9 bg-stone-900 text-white text-xs font-medium tracking-wider uppercase rounded hover:bg-stone-700 transition"
          >
            {t.nav.requestQuote}
          </Link>

          {/* Mobile menu */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden w-9 h-9 flex items-center justify-center"
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/></svg>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-neutral-200 bg-white">
          <nav className="flex flex-col p-4 gap-1 text-sm">
            {(['home', 'products', 'origin', 'rawMaterial', 'fabric', 'oem', 'factory', 'blog', 'contact'] as const).map((k) => (
              <Link
                key={k}
                href={`/${locale}${k === 'home' ? '' : '/' + (
                  k === 'products' ? 'products' :
                  k === 'origin' ? 'origin' :
                  k === 'rawMaterial' ? 'raw-material' :
                  k === 'fabric' ? 'fabric' :
                  k === 'oem' ? 'oem' :
                  k === 'factory' ? 'factory' :
                  k === 'blog' ? 'blog' :
                  'contact'
                )}`}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded hover:bg-stone-50"
              >
                {t.nav[k]}
              </Link>
            ))}
            <Link href={`/${locale}/contact`} onClick={() => setMobileOpen(false)} className="mt-2 text-center px-4 py-2 bg-stone-900 text-white text-xs font-medium uppercase tracking-wider rounded">
              {t.nav.requestQuote}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}