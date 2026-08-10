import { MetadataRoute } from 'next';
import { locales, SITE_URL, hreflangMap } from '../lib/i18n/config';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = SITE_URL;
  const paths = ['', '/origin', '/raw-material', '/fabric', '/oem', '/factory', '/downloads', '/blog', '/contact', '/privacy', '/terms', '/faq', '/cookie-policy'];
  const out: MetadataRoute.Sitemap = [];

  // 1) 静态页面: 13 paths × 6 locales = 78 条
  for (const p of paths) {
    for (const loc of locales) {
      out.push({
        url: `${base}/${loc}${p}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: p === '' ? 1.0 : 0.7,
        alternates: {
          languages: Object.fromEntries(
            locales.map((l) => [hreflangMap[l], `${base}/${l}${p}`])
          ),
        },
      });
    }
  }

  // 2) 产品详情页: 591 products × 6 locales = 3546 条 (B2B 核心)
  try {
    const { getAllProducts } = await import('../lib/products.server');
    const products = await getAllProducts();
    for (const p of products) {
      for (const loc of locales) {
        out.push({
          url: `${base}/${loc}/products/${p.code}`,
          lastModified: new Date(),
          changeFrequency: 'weekly',
          priority: 0.8,
          alternates: {
            languages: Object.fromEntries(
              locales.map((l) => [hreflangMap[l], `${base}/${l}/products/${p.code}`])
            ),
          },
        });
      }
    }
  } catch {
    // 数据缺失时跳过产品页（不阻塞 deploy）
  }

  return out;
}