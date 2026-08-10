import { type Locale } from '../../../lib/i18n/config';

export default async function CookiePolicyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <article className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="font-serif text-3xl mb-2">Cookie Policy</h1>
      <p className="text-xs text-stone-500 mb-6">Last updated: 2026-06-17</p>
      <div className="space-y-4 text-sm text-stone-700 leading-relaxed">
        <p><b>Essential cookies:</b> Required for site function — language preference, cookie consent state. Cannot be disabled.</p>
        <p><b>Analytics cookies:</b> Google Analytics 4 — page views, traffic sources, country distribution. Anonymized IP. Disabled if you reject.</p>
        <p><b>Marketing cookies:</b> Conversion tracking, remarketing audiences. Opt-in only.</p>
        <p>You can change your cookie preferences anytime via the floating button at the bottom of the page.</p>
      </div>
    </article>
  );
}