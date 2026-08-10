'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { getTranslation } from '../../../lib/i18n/dictionaries';
import { type Locale, factory } from '../../../lib/i18n/config';

// 全网右下角永久悬浮双按钮 — 强制 1:1 权重
// 海外 IP 轻微高亮 WhatsApp，国内 IP 轻微高亮 WeChat
export default function FloatingIM({ locale }: { locale: Locale }) {
  const t = getTranslation(locale);
  const [wechatOpen, setWechatOpen] = useState(false);
  const [isCN, setIsCN] = useState(false);

  useEffect(() => {
    // 简化的 IP 检测：前端只能看时区+语言做粗略判断
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    const lang = navigator.language || '';
    setIsCN(tz.includes('Shanghai') || tz.includes('Asia/Shanghai') || lang.startsWith('zh'));
    // 实际生产应调 /api/geo-from-ip 用服务端 IP 库
  }, []);

  const whatsappUrl = `https://wa.me/${factory.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(
    locale === 'cn'
      ? '你好，我想咨询羊绒报价'
      : 'Hi, I would like to inquire about cashmere bulk pricing'
  )}`;

  // GA4 事件埋点（GA4 加载后）
  const track = (channel: string) => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'floating_im_click', {
        channel,
        locale,
        page: window.location.pathname,
      });
    }
  };

  return (
    <>
      {/* 双按钮 */}
      <div
        className="fixed right-5 bottom-5 z-50 flex flex-col gap-3"
        aria-label="Instant messaging contact"
      >
        {/* WhatsApp */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('whatsapp')}
          className={`group relative w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 shadow-lg flex items-center justify-center transition-all hover:scale-110 ${
            !isCN ? 'ring-4 ring-green-200' : 'ring-2 ring-green-100'
          }`}
          title={`${t.floating.whatsappLabel} · ${factory.whatsapp}`}
        >
          <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          {/* Tooltip */}
          <span className="absolute right-16 top-1/2 -translate-y-1/2 whitespace-nowrap bg-stone-900 text-white text-xs px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition">
            {t.floating.whatsappLabel}
          </span>
          {!isCN && (
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-amber-400 rounded-full animate-pulse" />
          )}
        </a>

        {/* WeChat */}
        <button
          onClick={() => { setWechatOpen(true); track('wechat'); }}
          className={`group relative w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 shadow-lg flex items-center justify-center transition-all hover:scale-110 ${
            isCN ? 'ring-4 ring-emerald-200' : 'ring-2 ring-emerald-100'
          }`}
          title={`${t.floating.wechatLabel} · ${factory.wechatId}`}
        >
          <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 01.213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.327.327 0 00.167-.054l1.903-1.114a.864.864 0 01.717-.098 10.16 10.16 0 002.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18 0 .651-.52 1.18-1.162 1.18-.642 0-1.162-.529-1.162-1.18 0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18 0 .651-.52 1.18-1.162 1.18-.642 0-1.162-.529-1.162-1.18 0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 01.598.082l1.584.926a.272.272 0 00.14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 01-.023-.156.49.49 0 01.201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.27-.027-.407-.032zm-2.328 3.158c.535 0 .969.44.969.982 0 .543-.434.982-.969.982-.535 0-.969-.44-.969-.982 0-.543.434-.982.97-.982zm4.844 0c.535 0 .969.44.969.982 0 .543-.434.982-.969.982-.535 0-.969-.44-.969-.982 0-.543.434-.982.969-.982z"/>
          </svg>
          <span className="absolute right-16 top-1/2 -translate-y-1/2 whitespace-nowrap bg-stone-900 text-white text-xs px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition">
            {t.floating.wechatLabel}
          </span>
          {isCN && (
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-amber-400 rounded-full animate-pulse" />
          )}
        </button>
      </div>

      {/* WeChat QR 弹窗（PC 端显示二维码，移动端唤起 weixin://） */}
      {wechatOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setWechatOpen(false)}
        >
          <div
            className="bg-white rounded-lg shadow-2xl p-6 max-w-sm w-full relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setWechatOpen(false)}
              className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center text-stone-500 hover:text-stone-900"
              aria-label="Close"
            >
              ✕
            </button>
            <h3 className="text-lg font-semibold text-stone-900 mb-1">{t.floating.wechatQrTitle}</h3>
            <p className="text-xs text-stone-600 mb-4">{t.floating.wechatQrDesc}</p>
            <div className="bg-stone-100 aspect-square flex items-center justify-center mb-4 rounded">
              {/* TODO: 替换成真实微信二维码图片 /wechat-qr.png */}
              <div className="text-center p-6">
                <div className="w-32 h-32 bg-white mx-auto mb-3 grid grid-cols-8 gap-px">
                  {Array.from({ length: 64 }).map((_, i) => (
                    <div key={i} className={Math.random() > 0.5 ? 'bg-stone-900' : 'bg-white'} />
                  ))}
                </div>
                <div className="text-[10px] text-stone-500 uppercase tracking-wider">WeChat ID: {factory.wechatId}</div>
              </div>
            </div>
            <div className="text-[11px] text-stone-500 text-center">{t.floating.scanHint}</div>
          </div>
        </div>
      )}
    </>
  );
}