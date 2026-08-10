'use client';
import { useState } from 'react';
import { getTranslation } from '../../../lib/i18n/dictionaries';
import { type Locale } from '../../../lib/i18n/config';

type FormKind = 'raw-material' | 'fabric' | 'oem';

const KIND_LABELS: Record<FormKind, Record<Locale, string>> = {
  'raw-material': {
    en: 'Raw Material Bulk Inquiry',
    de: 'Rohstoff-Großhandelsanfrage',
    fr: 'Demande matière première',
    jp: '原料大口引合',
    kr: '원료 대량 문의',
    cn: '原料批量采购询盘',
  },
  fabric: {
    en: 'Yarn & Fabric Inquiry',
    de: 'Garn & Stoff Anfrage',
    fr: 'Demande fil & tissu',
    jp: '糸・生地 引合',
    kr: '원사·원단 문의',
    cn: '纱线面料询盘',
  },
  oem: {
    en: 'Garment OEM Custom Inquiry',
    de: 'Bekleidung OEM Anfrage',
    fr: 'Demande vêtements OEM',
    jp: '衣料 OEM 引合',
    kr: '의류 OEM 문의',
    cn: '成衣代工定制询盘',
  },
};

const PRODUCT_OPTIONS: Record<FormKind, Record<Locale, string[]>> = {
  'raw-material': {
    en: ['White Cashmere Fiber', 'Grey Cashmere Fiber', 'Brown Cashmere Fiber', 'Blended Cashmere'],
    de: ['Weißes Kaschmir', 'Graues Kaschmir', 'Braunes Kaschmir', 'Mischkaschmir'],
    fr: ['Cachemire blanc', 'Cachemire gris', 'Cachemire brun', 'Cachemire mélangé'],
    jp: ['白カシミア', '青カシミア', '紫カシミア', '混紡カシミア'],
    kr: ['백캐시미어', '청캐시미어', '자캐시미어', '혼방 캐시미어'],
    cn: ['白绒', '青绒', '紫绒', '混纺羊绒'],
  },
  fabric: {
    en: ['Worsted 100% Cashmere', 'Woolen Cashmere Blend', 'Cashmere-Silk Blend', 'Cashmere-Wool Blend'],
    de: ['Kammgarn 100% Kaschmir', 'Streichgarn Mischung', 'Kaschmir-Seide', 'Kaschmir-Wolle'],
    fr: ['Peigné 100% cachemire', 'Cardé mélangé', 'Cachemire-soie', 'Cachemire-laine'],
    jp: ['梳毛100%カシミア', '紡毛カシミア混紡', 'カシミア・シルク', 'カシミア・ウール'],
    kr: ['소모 100% 캐시미어', '방모 캐시미어 혼방', '캐시미어·실크', '캐시미어·울'],
    cn: ['精纺 100% 羊绒', '粗纺羊绒混纺', '羊绒真丝混纺', '羊绒羊毛混纺'],
  },
  oem: {
    en: ['Cashmere Sweater', 'Cashmere Coat', 'Cashmere Skirt/Dress', 'Cashmere Scarf/Shawl'],
    de: ['Kaschmir Pullover', 'Kaschmir Mantel', 'Kaschmir Rock/Kleid', 'Kaschmir Schal'],
    fr: ['Pull cachemire', 'Manteau cachemire', 'Jupe/Robe cachemire', 'Écharpe cachemire'],
    jp: ['カシミアセーター', 'カシミアコート', 'カシミアスカート', 'カシミアスカーフ'],
    kr: ['캐시미어 스웨터', '캐시미어 코트', '캐시미어 스커트', '캐시미어 스카프'],
    cn: ['羊绒衫', '羊绒大衣', '羊绒裙/连衣裙', '羊绒围巾/披肩'],
  },
};

export default function InquiryForm({ kind, locale }: { kind: FormKind; locale: Locale }) {
  const t = getTranslation(locale);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    company: '', contactName: '', email: '', phone: '', country: '',
    productType: '', quantity: '', specification: '', targetPrice: '', deliveryTime: '', message: '',
  });

  const update = (k: keyof typeof form, v: string) => setForm({ ...form, [k]: v });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.company || !form.contactName || !form.email || !form.country) {
      setError(t.form.errorRequired);
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind, locale, ...form }),
      });
      if (!res.ok) throw new Error('submit failed');
      setSuccess(true);
      // GA4 转化事件
      if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'inquiry_submit', { kind, locale });
      }
    } catch (e) {
      setError('Submission failed. Please email us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-8 text-center">
        <div className="text-4xl mb-3">✓</div>
        <h3 className="text-xl font-semibold text-emerald-900 mb-2">{t.form.successTitle}</h3>
        <p className="text-sm text-emerald-700">{t.form.successDesc}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="bg-white border border-stone-200 rounded-lg p-6 md:p-8 space-y-4">
      <div className="mb-2">
        <div className="text-xs uppercase tracking-widest text-amber-700 font-medium mb-1">{KIND_LABELS[kind][locale]}</div>
        <h2 className="text-2xl font-serif text-stone-900">{t.form.title}</h2>
        <p className="text-xs text-stone-500 mt-1">{t.common.moqNote}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label={t.form.fields.company} required value={form.company} onChange={(v) => update('company', v)} />
        <Field label={t.form.fields.contactName} required value={form.contactName} onChange={(v) => update('contactName', v)} />
        <Field label={t.form.fields.email} required type="email" value={form.email} onChange={(v) => update('email', v)} />
        <Field label={t.form.fields.phone} value={form.phone} onChange={(v) => update('phone', v)} />
        <Field label={t.form.fields.country} required value={form.country} onChange={(v) => update('country', v)} />
        <SelectField
          label={t.form.fields.productType}
          options={PRODUCT_OPTIONS[kind][locale]}
          value={form.productType}
          onChange={(v) => update('productType', v)}
        />
        <Field label={t.form.fields.quantity} value={form.quantity} onChange={(v) => update('quantity', v)} />
        <Field label={t.form.fields.deliveryTime} value={form.deliveryTime} onChange={(v) => update('deliveryTime', v)} />
        <Field label={t.form.fields.targetPrice} value={form.targetPrice} onChange={(v) => update('targetPrice', v)} />
        <Field label={t.form.fields.specification} value={form.specification} onChange={(v) => update('specification', v)} />
      </div>

      <div>
        <label className="block text-xs font-medium text-stone-700 mb-1.5">{t.form.fields.message}</label>
        <textarea
          value={form.message}
          onChange={(e) => update('message', e.target.value)}
          rows={4}
          className="w-full px-3 py-2.5 border border-stone-300 rounded text-sm focus:outline-none focus:border-stone-900"
        />
      </div>

      {error && <div className="text-xs text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">{error}</div>}

      <p className="text-[10px] text-stone-500">{t.form.privacy}</p>

      <button
        type="submit"
        disabled={submitting}
        className="w-full md:w-auto px-8 py-3 bg-stone-900 hover:bg-stone-700 disabled:bg-stone-400 text-white text-sm font-medium tracking-wider uppercase rounded transition"
      >
        {submitting ? t.form.submitting : t.form.submit}
      </button>
    </form>
  );
}

function Field({ label, required, type = 'text', value, onChange }: { label: string; required?: boolean; type?: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="block text-xs font-medium text-stone-700 mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2.5 border border-stone-300 rounded text-sm focus:outline-none focus:border-stone-900"
      />
    </div>
  );
}

function SelectField({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="block text-xs font-medium text-stone-700 mb-1.5">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2.5 border border-stone-300 rounded text-sm focus:outline-none focus:border-stone-900 bg-white"
      >
        <option value="">—</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}