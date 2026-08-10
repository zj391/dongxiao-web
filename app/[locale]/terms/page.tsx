import { type Locale } from '../../../lib/i18n/config';

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <article className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="font-serif text-3xl mb-2">B2B Business Terms</h1>
      <p className="text-xs text-stone-500 mb-6">Last updated: 2026-06-17</p>
      <div className="space-y-4 text-sm text-stone-700 leading-relaxed">
        <p><b>1. MOQ:</b> Minimum Order Quantity is 50 pieces/kg per product line. Mixed orders welcome above 200pcs total.</p>
        <p><b>2. Pricing:</b> All prices quoted EXW Ordos or FOB Tianjin in USD. Subject to raw material market fluctuation; valid for 30 days.</p>
        <p><b>3. Payment:</b> 30% T/T deposit upon order confirmation; 70% balance before shipment. L/C acceptable for orders above USD 50,000.</p>
        <p><b>4. Lead Time:</b> Sample 7-10 days; bulk production 30-45 days after deposit & sample approval.</p>
        <p><b>5. Quality:</b> All products meet AQL 2.5 inspection standards. OEKO-TEX 100 certified.</p>
        <p><b>6. Shipping:</b> FOB/CIF/CIP/DDP available. Default FOB Tianjin.</p>
        <p><b>7. Returns:</b> Claims accepted within 14 days of receipt with photographic evidence.</p>
      </div>
    </article>
  );
}