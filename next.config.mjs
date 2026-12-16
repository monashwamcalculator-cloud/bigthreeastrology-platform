/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31536000,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  async redirects() {
    return [
      {
        source: '/privacy',
        destination: '/privacy-policy',
        permanent: true,
      },
      {
        source: '/terms',
        destination: '/terms-and-conditions',
        permanent: true,
      },
      {
        source: '/tools/love-compatibility-calculator',
        destination: '/tools/love-compatibility',
        permanent: true,
      },
      {
        source: '/tools/jupiter-sign-calculator',
        destination: '/tools/jupiter-sign',
        permanent: true,
      },
      {
        source: '/tools/chiron-sign-calculator',
        destination: '/tools/chiron',
        permanent: true,
      },
      {
        source: '/tools/moon-sign-calculator',
        destination: '/tools/moon-sign',
        permanent: true,
      },
      {
        source: '/tools/sun-sign-calculator',
        destination: '/tools/sun-sign',
        permanent: true,
      },
      {
        source: '/tools/saturn-sign-calculator',
        destination: '/tools/saturn-sign',
        permanent: true,
      },
      {
        source: '/tools/mars-sign-calculator',
        destination: '/tools/mars-sign',
        permanent: true,
      },
      {
        source: '/tools/rising-sign-calculator',
        destination: '/tools/rising-sign',
        permanent: true,
      },
      {
        source: '/tools/mercury-sign-calculator',
        destination: '/tools/mercury-sign',
        permanent: true,
      },
      {
        source: '/tools/venus-sign-calculator',
        destination: '/tools/venus-sign',
        permanent: true,
      },
      {
        source: '/tools/life-path',
        destination: '/tools/life-path-number',
        permanent: true,
      },
      {
        source: '/tools/big-three-calculator',
        destination: '/tools/big-three',
        permanent: true,
      },
      {
        source: '/tools/big-three-sign-calculator',
        destination: '/tools/big-three',
        permanent: true,
      },
      {
        source: '/blog/vimshottari-dasha-explained',
        destination: '/blog/vimshottari-dasha-explained-planetary-periods',
        permanent: true,
      },
      {
        source: '/blog/vimshottari-dasha-calculator-guide',
        destination: '/blog/vimshottari-dasha-explained-planetary-periods',
        permanent: true,
      },
      {
        source: '/love-compatibility-calculator',
        destination: '/tools/love-compatibility',
        permanent: true,
      },
      {
        source: '/jupiter-sign-calculator',
        destination: '/tools/jupiter-sign',
        permanent: true,
      },
      {
        source: '/chiron-sign-calculator',
        destination: '/tools/chiron',
        permanent: true,
      },
      {
        source: '/moon-sign-calculator',
        destination: '/tools/moon-sign',
        permanent: true,
      },
      {
        source: '/sun-sign-calculator',
        destination: '/tools/sun-sign',
        permanent: true,
      },
      {
        source: '/saturn-sign-calculator',
        destination: '/tools/saturn-sign',
        permanent: true,
      },
      {
        source: '/mars-sign-calculator',
        destination: '/tools/mars-sign',
        permanent: true,
      },
      {
        source: '/rising-sign-calculator',
        destination: '/tools/rising-sign',
        permanent: true,
      },
      {
        source: '/mercury-sign-calculator',
        destination: '/tools/mercury-sign',
        permanent: true,
      },
      {
        source: '/venus-sign-calculator',
        destination: '/tools/venus-sign',
        permanent: true,
      },
      {
        source: '/big-three-sign-calculator',
        destination: '/tools/big-three',
        permanent: true,
      },
      {
        source: '/blog/mayan-astrology-sign-guide',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/blog/chiron-sign-calculator-guide',
        destination: '/tools/chiron',
        permanent: true,
      },
      {
        source: '/blog/synastry-chart-calculator-guide',
        destination: '/blog/vedic-kundali-milan-36-guna-guide',
        permanent: true,
      },
      {
        source: '/blog/whats-my-big-3-guide',
        destination: '/blog/how-to-read-big-three',
        permanent: true,
      },
    ];
  },
  headers: async () => [
    {
      source: '/:path*',
      headers: [
        {
          key: 'X-DNS-Prefetch-Control',
          value: 'on',
        },
        {
          key: 'Strict-Transport-Security',
          value: 'max-age=63072000; includeSubDomains; preload',
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff',
        },
        {
          key: 'X-Frame-Options',
          value: 'SAMEORIGIN',
        },
        {
          key: 'Referrer-Policy',
          value: 'strict-origin-when-cross-origin',
        },
        {
          key: 'Permissions-Policy',
          value: 'camera=(), microphone=(), geolocation=()',
        },
      ],
    },
    {
      source: '/home/:path*',
      headers: [
        {
          key: 'Cache-Control',
          value: 'public, max-age=31536000, immutable',
        },
      ],
    },
    {
      source: '/blog/:path*',
      headers: [
        {
          key: 'Cache-Control',
          value: 'public, max-age=31536000, immutable',
        },
      ],
    },
  ],
};

export default nextConfig;
