'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getTranslation } from '../../../lib/i18n/dictionaries';
import { type Locale } from '../../../lib/i18n/config';

const COOKIE_KEY = 'dongxiao_cookie_consent';

export default function CookieConsent({ locale }: { locale: Locale }) {
  const t = getTranslation(locale);
  const [visible, setVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem(COOKIE_KEY) : null;
    if (!saved) {
      // 延迟 1s 弹出，避免首屏干扰
      const t = setTimeout(() => setVisible(true), 1000);
      return () => clearTimeout(t);
    }
  }, []);

  const persist = (mode: 'all' | 'essential' | 'custom') => {
    const data = { mode, analytics: mode === 'all' ? true : mode === 'essential' ? false : analytics, marketing: mode === 'all' ? true : mode === 'essential' ? false : marketing, ts: Date.now() };
    localStorage.setItem(COOKIE_KEY, JSON.stringify(data));
    setVisible(false);
    setShowSettings(false);
    // TODO: 根据选择启用/禁用对应的追踪脚本
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 bg-stone-900 text-stone-100 border-t border-stone-700 shadow-2xl">
      <div className="max-w-[1280px] mx-auto px-6 py-4">
        {!showSettings ? (
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex-1">
              <div className="font-semibold text-sm mb-1">🍪 {t.cookie.title}</div>
              <p className="text-xs text-stone-300 leading-relaxed max-w-3xl">{t.cookie.desc}</p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <button onClick={() => setShowSettings(true)} className="text-xs px-3 py-2 border border-stone-600 hover:border-stone-400 transition rounded">
                {t.cookie.settings}
              </button>
              <button onClick={() => persist('essential')} className="text-xs px-4 py-2 bg-stone-700 hover:bg-stone-600 transition rounded">
                {t.cookie.reject}
              </button>
              <button onClick={() => persist('all')} className="text-xs px-4 py-2 bg-amber-500 text-stone-900 font-medium hover:bg-amber-400 transition rounded">
                {t.cookie.accept}
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="font-semibold text-sm">{t.cookie.settings}</div>
              <button onClick={() => setShowSettings(false)} className="text-stone-400 hover:text-white text-xs">← Back</button>
            </div>
            <div className="space-y-2 mb-4 text-xs">
              <label className="flex items-center gap-3">
                <input type="checkbox" checked disabled className="w-4 h-4" />
                <span className="flex-1"><b>Essential</b> — Required for site function (always on)</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} className="w-4 h-4" />
                <span className="flex-1"><b>Analytics</b> — Google Analytics 4 traffic analysis</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} className="w-4 h-4" />
                <span className="flex-1"><b>Marketing</b> — Remarketing & conversion tracking</span>
              </label>
            </div>
            <div className="flex gap-2 justify-end">
              <Link href={`/${locale}/cookie-policy`} className="text-xs underline text-stone-400 self-center mr-auto">{t.cookie.privacyLink}</Link>
              <button onClick={() => persist('custom')} className="text-xs px-4 py-2 bg-stone-700 hover:bg-stone-600 rounded">Save preferences</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}