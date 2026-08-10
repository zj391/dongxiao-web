import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getProductByCode, getAllProducts } from '../../../../lib/products.server';
import { productImageUrl } from '../../../../lib/products';
import { type Locale, locales, SITE_URL, factory, hreflangMap } from '../../../../lib/i18n/config';
import ProductDetailClient from './ProductDetailClient';

export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map((p) => ({ code: p.code }));
}

/**
 * 从 "100 pcs" / "100pieces" / "100 件" 抽出数字 MOQ
 * 抽不出时回落到 factory.moq
 */
function parseMoq(raw: string | undefined): number {
  if (!raw) return factory.moq;
  const m = raw.match(/(\d+)/);
  return m ? parseInt(m[1], 10) : factory.moq;
}

/**
 * 从 "9.2-16.5美元/件" / "$9.2-16.5" 抽出价格区间
 * 抽不出返回 null (Rich Result 不会显示价格)
 */
function parsePriceRange(raw: string | undefined): { min: number; max: number } | null {
  if (!raw) return null;
  const m = raw.match(/(\d+\.?\d*)\s*[-–—]\s*(\d+\.?\d*)/);
  if (m) return { min: parseFloat(m[1]), max: parseFloat(m[2]) };
  const single = raw.match(/(\d+\.?\d*)/);
  return single ? { min: parseFloat(single[1]), max: parseFloat(single[1]) } : null;
}

export async function generateMetadata({ params }: { params: Promise<{ code: string }> }): Promise<Metadata> {
  const { code } = await params;
  const product = await getProductByCode(code);
  if (!product) return { title: 'Product Not Found' };

  // 6 语言 hreflang — 每语言指向同一个产品的对应语言版
  const languages: Record<string, string> = {};
  for (const loc of locales) {
    languages[hreflangMap[loc]] = `${SITE_URL}/${loc}/products/${product.code}`;
  }
  languages['x-default'] = `${SITE_URL}/en/products/${product.code}`;

  return {
    title: `${product.name} (${product.code}) — Ordos Cashmere`,
    description: `${product.name}. ${product.material} · ${product.micron} · MOQ ${product.moq}. ${product.desc}`,
    alternates: {
      canonical: `${SITE_URL}/en/products/${product.code}`, // 默认 en，OG/Twitter 共用
      languages,
    },
    openGraph: {
      images: [productImageUrl(product.images[0])],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ code: string; locale: string }>;
}) {
  const { code, locale } = await params;
  const product = await getProductByCode(code);
  if (!product) notFound();

  // 相关产品：同类目，排除自身，4 个
  const all = await getAllProducts();
  const related = all.filter((p) => p.category === product.category && p.code !== product.code).slice(0, 4);

  // ── Product JSON-LD (Rich Result 完整化) ──
  const moq = parseMoq(product.moq);
  const priceRange = parsePriceRange(product.price);
  const productUrl = `${SITE_URL}/${locale}/products/${product.code}`;
  const allImages = product.images.map(productImageUrl);

  const ld: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    sku: product.code,
    mpn: product.code,
    image: allImages,
    description: product.desc,
    category: product.category,
    brand: { '@type': 'Brand', name: factory.name },
    // Manufacturer (Organization 完整信息) — 决定 Rich Result 的品牌卡片
    manufacturer: {
      '@type': 'Organization',
      name: factory.name,
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Industrial Park, Dongsheng District',
        addressLocality: 'Ordos',
        addressRegion: 'Inner Mongolia',
        postalCode: '017000',
        addressCountry: 'CN',
      },
    },
    // B2B 关键属性 — additionalProperty 决定 Rich Result 的属性卡片
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Material', value: product.material },
      { '@type': 'PropertyValue', name: 'Fiber Micron', value: product.micron },
      { '@type': 'PropertyValue', name: 'MOQ', value: `${moq} pieces` },
      { '@type': 'PropertyValue', name: 'Lead Time', value: product.lead },
      { '@type': 'PropertyValue', name: 'Sample Time', value: product.sample_time },
      { '@type': 'PropertyValue', name: 'Origin', value: 'Ordos, Inner Mongolia, China' },
    ],
  };

  // Offers — B2B 价格/MOQ 关键
  if (priceRange) {
    ld.offers = {
      '@type': 'AggregateOffer',
      priceCurrency: 'USD',
      lowPrice: priceRange.min,
      highPrice: priceRange.max,
      offerCount: 1,
      // eligibleQuantity 表达 B2B 起订量
      eligibleQuantity: {
        '@type': 'QuantitativeValue',
        value: moq,
        unitText: 'pieces',
        minValue: moq,
      },
      availability: 'https://schema.org/MadeToOrder',
      priceValidUntil: new Date(Date.now() + 365 * 24 * 3600 * 1000).toISOString().split('T')[0],
      url: productUrl,
      seller: {
        '@type': 'Organization',
        name: factory.name,
        url: SITE_URL,
      },
    };
  } else {
    // 价格未知时只给 MOQ
    ld.offers = {
      '@type': 'Offer',
      priceCurrency: 'USD',
      priceSpecification: {
        '@type': 'PriceSpecification',
        priceCurrency: 'USD',
        eligibleQuantity: {
          '@type': 'QuantitativeValue',
          value: moq,
          minValue: moq,
          unitText: 'pieces',
        },
      },
      availability: 'https://schema.org/MadeToOrder',
      url: productUrl,
    };
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ProductDetailClient product={product} related={related} locale={locale as Locale} />
    </>
  );
}
