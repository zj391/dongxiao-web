import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ['image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    dangerouslyAllowSVG: false,
    unoptimized: process.env.NODE_ENV === 'development',
  },
  // 中文 locale 别名归一化：hreflang 标准用 zh-CN，URL 短码用 cn
  // 外部爬虫按 hreflang 抓 /zh-CN/... → 308 到 /cn/...，避免 404 + 保 SEO 权重
  // proxy.ts 处理不了一对多的路径模式（matcher 不支持变长前缀别名），用 next.config redirects 更稳
  async redirects() {
    return [
      { source: '/zh-CN', destination: '/cn', permanent: true },
      { source: '/zh-CN/:path*', destination: '/cn/:path*', permanent: true },
      { source: '/zh-cn', destination: '/cn', permanent: true },
      { source: '/zh-cn/:path*', destination: '/cn/:path*', permanent: true },
      { source: '/zh', destination: '/cn', permanent: true },
      { source: '/zh/:path*', destination: '/cn/:path*', permanent: true },
    ];
  },
};

export default nextConfig;
