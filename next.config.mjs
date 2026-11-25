const isExport = process.env.CF_PAGES === '1' || process.env.OUTPUT_EXPORT === 'true' || !process.env.VERCEL;


/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(isExport ? { output: 'export' } : {}),
  eslint: {
    ignoreDuringBuilds: true,
  },
  compress: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
      },
    ],
  },
  ...(isExport ? {} : {
  async redirects() {
    return [
      {
        source: '/tools/free-ai-chat',
        destination: '/tools',
        permanent: true,
      },

      {
        source: '/blog',
        destination: '/latest-publications',
        permanent: true,
      },
      {
        source: '/terms',
        destination: '/terms-and-conditions',
        permanent: true,
      },
      {
        source: '/blog/strategic-impact-of-ai-programing-on-modern-enterprise-architecture',
        destination: '/blog/strategic-impact-of-ai-programming-on-modern-enterprise-architecture',
        permanent: true,
      },
      {
        source: '/blog/top-free-ai-video-generators-2026',
        destination: '/blog/best-free-ai-video-generators-text-to-video-2026',
        permanent: true,
      },
      {
        source: '/blog/scaling-enterprise-workflows-with-advanced-artificial-ai-solutions',
        destination: '/blog/architecting-enterprise-scale-and-efficiency-with-modern-ai-systems',
        permanent: true,
      },
      {
        source: '/blog/scaling-enterprise-workflows-with-conversational-artificial-intelligence',
        destination: '/blog/artificial-intelligence-chatbots-enterprise-architecture-roi',
        permanent: true,
      },
      {
        source: '/blog/optimizing-enterprise-ai-use-for-maximum-scalability-and-roi',
        destination: '/blog/artificial-intelligence-in-business-implementation-roi-guide',
        permanent: true,
      },
      {
        source: '/blog/scaling-operations-strategic-evolution-of-ai-in-business',
        destination: '/blog/artificial-intelligence-in-business-implementation-roi-guide',
        permanent: true,
      },
      {
        source: '/blog/taproad-modern-digital-infrastructure-growth',
        destination: '/blog/mastering-nextjs-performance-2026',
        permanent: true,
      },
      {
        source: '/blog/scaling-digital-operations-business-sites-in-india',
        destination: '/blog/most-profitable-digital-business-models-microsaas-2026',
        permanent: true,
      },
      {
        source: '/blog/digital-diplomacy-cybersecurity-lessons-bridge-of-spies-spielberg',
        destination: '/blog/mastering-nextjs-performance-2026',
        permanent: true,
      },
      {
        source: '/blog/leadership-quotes-operating-code-strategic-tech-frameworks',
        destination: '/blog/hyper-focused-productivity-systems',
        permanent: true,
      },
      {
        source: '/blog/best-side-hustles-to-make-1000-a-month-2026',
        destination: '/blog/most-profitable-digital-business-models-microsaas-2026',
        permanent: true,
      },
      {
        source: '/blog/how-to-make-money-online-2026-legitimate-methods-beginners',
        destination: '/blog/how-to-scale-digital-micro-saas',
        permanent: true,
      },
      {
        source: '/blog/passive-income-ideas-8-proven-wealth-systems-2026',
        destination: '/blog/most-profitable-digital-business-models-microsaas-2026',
        permanent: true,
      },
      {
        source: '/blog/legitimate-work-from-home-jobs-high-paying-remote-careers-2026',
        destination: '/blog/building-high-impact-developer-portfolios',
        permanent: true,
      },
      {
        source: '/blog/forbes-top-business-and-wealth-tips-2026',
        destination: '/blog/artificial-intelligence-in-business-implementation-roi-guide',
        permanent: true,
      },
      {
        source: '/blog/digital-transformation-and-the-best-ways-to-support-local-businesses',
        destination: '/blog/artificial-intelligence-in-business-implementation-roi-guide',
        permanent: true,
      },
      {
        source: '/blog/future-of-remote-work-digital-nomad-careers-2026',
        destination: '/blog/hyper-focused-productivity-systems',
        permanent: true,
      },
      {
        source: '/blog/laptop-giveaway-scams-warning-signs-phishing-prevention',
        destination: '/blog/casetext-login-cocounsel-ai-legal-research-evaluation-guide',
        permanent: true,
      },
      {
        source: '/blog/tg-daily-tech-news-review-and-best-articles',
        destination: '/blog/decoding-ai-news-last-24-hours-enterprise-ai-impact-and-strategy',
        permanent: true,
      },
      {
        source: '/blog/bbc-tech-coverage-and-digital-media-trends',
        destination: '/blog/ai-news-and-commentary-feb-20-27-2026-frontier-models-enterprise-shifts',
        permanent: true,
      },
      {
        source: '/blog/architecting-enterprise-growth-strategic-impact-ai-technology',
        destination: '/blog/architecting-enterprise-scale-and-efficiency-with-modern-ai-systems',
        permanent: true,
      },
      {
        source: '/blog/ai-and-the-future-enterprise-architecture-autonomous-systems',
        destination: '/blog/navigating-the-future-of-ai-in-enterprise-software-architectures',
        permanent: true,
      },
      {
        source: '/blog/future-of-artificial-intelligence-next-gen-enterprise-tech',
        destination: '/blog/the-evolution-of-ai-development-strategies-for-the-modern-tech-era',
        permanent: true,
      },
      {
        source: '/blog/evolution-of-technology-future-trends',
        destination: '/blog/the-evolution-of-ai-development-strategies-for-the-modern-tech-era',
        permanent: true,
      },
      {
        source: '/blog/is-liquid-iv-good-for-you-analyzing-d2c-tech-saas-growth',
        destination: '/blog/how-to-scale-digital-micro-saas',
        permanent: true,
      },
      {
        source: '/blog/is-liquid-iv-good-for-you',
        destination: '/blog/how-to-scale-digital-micro-saas',
        permanent: true,
      },
      {
        source: '/blog/optimizing-field-operations-mileage-rate-2025',
        destination: '/blog/how-to-scale-digital-micro-saas',
        permanent: true,
      },
      {
        source: '/blog/architecting-financial-growth-the-milestone-card-credit-strategy',
        destination: '/blog/artificial-intelligence-in-business-implementation-roi-guide',
        permanent: true,
      },
      {
        source: '/blog/how-to-start-a-photography-business-tech-saas-blueprint',
        destination: '/blog/how-to-scale-digital-micro-saas',
        permanent: true,
      },
      {
        source: '/blog/architecting-enterprise-scale-and-productivity-on-national-coffee-day',
        destination: '/blog/ultimate-personal-productivity-stack-10x-focus',
        permanent: true,
      },
      {
        source: '/blog/architecting-financial-growth-milestone-card-credit-strategy',
        destination: '/blog/artificial-intelligence-in-business-implementation-roi-guide',
        permanent: true,
      },
      {
        source: '/blog/best-myfitnesspal-alternative-options',
        destination: '/blog/ultimate-personal-productivity-stack-10x-focus',
        permanent: true,
      },
      {
        source: '/blog/canine-benadryl-dosage-uses-side-effects-guide',
        destination: '/blog/artificial-intelligence-in-business-implementation-roi-guide',
        permanent: true,
      },
      {
        source: '/blog/decoding-claires-closing-enterprise-strategy-and-market-dynamics',
        destination: '/blog/artificial-intelligence-in-business-implementation-roi-guide',
        permanent: true,
      },
      {
        source: '/blog/future-of-remote-work-and-ambient-intelligence',
        destination: '/blog/hyper-focused-productivity-systems',
        permanent: true,
      },
      {
        source: '/blog/gabapentin-for-cats-dosage-uses-side-effects-guide',
        destination: '/blog/artificial-intelligence-in-business-implementation-roi-guide',
        permanent: true,
      },
      {
        source: '/blog/holiday-motivation-architecting-enterprise-velocity',
        destination: '/blog/ultimate-personal-productivity-stack-10x-focus',
        permanent: true,
      },
      {
        source: '/blog/how-to-be-a-global-citizen-be-informed-get-involved',
        destination: '/blog/artificial-intelligence-in-business-implementation-roi-guide',
        permanent: true,
      },
      {
        source: '/blog/how-to-become-a-paralegal-complete-career-guide',
        destination: '/blog/artificial-intelligence-in-business-implementation-roi-guide',
        permanent: true,
      },
      {
        source: '/blog/hypoallergenic-cats-ultimate-guide-allergy-friendly-breeds',
        destination: '/blog/artificial-intelligence-in-business-implementation-roi-guide',
        permanent: true,
      },
      {
        source: '/blog/is-liquid-iv-good-for-you-analyzing-d2c-tech-and-saas-growth',
        destination: '/blog/how-to-scale-digital-micro-saas',
        permanent: true,
      },
      {
        source: '/blog/love-wellness-daily-love-multivitamin-ingredients-efficacy-review',
        destination: '/blog/artificial-intelligence-in-business-implementation-roi-guide',
        permanent: true,
      },
      {
        source: '/blog/lugano-diamonds-and-jewelry-filed-for-chapter-11-bankruptcy-business-analysis',
        destination: '/blog/artificial-intelligence-in-business-implementation-roi-guide',
        permanent: true,
      },
      {
        source: '/blog/maya-angelou-poems-resilience-hope-analysis',
        destination: '/blog/deepseek-ai-vs-chatgpt-vs-claude-ultimate-showdown',
        permanent: true,
      },
      {
        source: '/blog/modern-tooth-fairy-folklore-economics-tech',
        destination: '/blog/the-evolution-of-ai-development-strategies-for-the-modern-tech-era',
        permanent: true,
      },
      {
        source: '/blog/money-piece-hair-trend-styling-maintenance-guide',
        destination: '/blog/how-to-scale-digital-micro-saas',
        permanent: true,
      },
      {
        source: '/blog/optimizing-capital-efficiency-and-tech-stacks-via-0-apr-car-deals',
        destination: '/blog/artificial-intelligence-in-business-implementation-roi-guide',
        permanent: true,
      },
      {
        source: '/blog/optimizing-compensation-workflows-salary-calculator-arkansas',
        destination: '/blog/artificial-intelligence-in-business-implementation-roi-guide',
        permanent: true,
      },
      {
        source: '/blog/optimizing-corporate-intelligence-via-north-carolina-business-search',
        destination: '/blog/scaling-market-intelligence-using-chatgpt-prompts-for-competitive-gap-analysis',
        permanent: true,
      },
      {
        source: '/blog/optimizing-enterprise-analytics-david-benavidez-next-fight',
        destination: '/blog/scaling-market-intelligence-using-chatgpt-prompts-for-competitive-gap-analysis',
        permanent: true,
      },
      {
        source: '/blog/optimizing-field-operations-strategic-impact-mileage-rate-2025',
        destination: '/blog/artificial-intelligence-in-business-implementation-roi-guide',
        permanent: true,
      },
      {
        source: '/blog/optimizing-workforce-operations-with-shiftnote-solutions',
        destination: '/blog/ultimate-personal-productivity-stack-10x-focus',
        permanent: true,
      },
      {
        source: '/blog/owi-meaning-operating-while-intoxicated-legal-penalties-defense',
        destination: '/blog/artificial-intelligence-in-business-implementation-roi-guide',
        permanent: true,
      },
      {
        source: '/blog/phone-prefix-702-location-time-zone-caller-identification',
        destination: '/blog/casetext-login-cocounsel-ai-legal-research-evaluation-guide',
        permanent: true,
      },
      {
        source: '/blog/sancerre-wine-french-appellation-tasting-notes-pairing-guide',
        destination: '/blog/how-to-scale-digital-micro-saas',
        permanent: true,
      },
      {
        source: '/blog/scaling-edtech-platforms-why-coursehero-promo-code-matters',
        destination: '/blog/how-to-scale-digital-micro-saas',
        permanent: true,
      },
      {
        source: '/blog/ugly-love-colleen-hoover-book-review-themes-analysis',
        destination: '/blog/deepseek-ai-vs-chatgpt-vs-claude-ultimate-showdown',
        permanent: true,
      },
      {
        source: '/blog/where-to-sell-jewelry-online-ecommerce-infrastructure',
        destination: '/blog/how-to-scale-digital-micro-saas',
        permanent: true,
      },
      {
        source: '/blog/woolino-sleep-sack-merino-wool-review',
        destination: '/blog/the-evolution-of-ai-development-strategies-for-the-modern-tech-era',
        permanent: true,
      },
      {
        source: '/blog/vollebak-carbon-fibre-dyneema-pants-top-alternatives',
        destination: '/blog/the-evolution-of-ai-development-strategies-for-the-modern-tech-era',
        permanent: true,
      },
      {
        source: '/blog/architecting-digital-asset-resilience-and-scalability-with-zatcoin',
        destination: '/blog/the-evolution-of-ai-development-strategies-for-the-modern-tech-era',
        permanent: true,
      },
      {
        source: '/blog/architecting-enterprise-compliance-with-an-illinois-paycheck-calculator',
        destination: '/blog/artificial-intelligence-in-business-implementation-roi-guide',
        permanent: true,
      },
      {
        source: '/blog/architecting-enterprise-workflows-black-flats-saas',
        destination: '/blog/how-to-scale-digital-micro-saas',
        permanent: true,
      },
      {
        source: '/blog/navigating-bruce-willis-disease-enterprise-tech-and-digital-continuity',
        destination: '/blog/inside-epic-systems-tech-giant-shaping-future-of-medicine',
        permanent: true,
      },
      {
        source: '/category/lifestyle',
        destination: '/category/technology',
        permanent: true,
      },
      {
        source: '/category/lifestyle/:slug*',
        destination: '/category/technology',
        permanent: true,
      },
      {
        source: '/blog/navigating-ai-news-updates-for-strategic-enterprise-growth',
        destination: '/blog/decoding-ai-news-last-24-hours-enterprise-ai-impact-and-strategy',
        permanent: true,
      },
      {
        source: '/blog/llm-news-today-enterprise-ai-architectures-market-dynamics',
        destination: '/blog/decoding-ai-news-last-24-hours-enterprise-ai-impact-and-strategy',
        permanent: true,
      },
      {
        source: '/blog/decoding-chatgpt-news-enterprise-ai-architectures-and-roi',
        destination: '/blog/chatgpt-vs-claude-vs-gemini-practical-comparison',
        permanent: true,
      },
      {
        source: '/blog/scaling-enterprise-content-pipelines-with-a-strategic-blog-post-about-ai',
        destination: '/blog/artificial-intelligence-in-business-implementation-roi-guide',
        permanent: true,
      },
      {
        source: '/feed',
        destination: '/rss.xml',
        permanent: true,
      },
      {
        source: '/feed/',
        destination: '/rss.xml',
        permanent: true,
      },
      {
        source: '/rss',
        destination: '/rss.xml',
        permanent: true,
      },
      {
        source: '/rss/',
        destination: '/rss.xml',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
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
        source: '/icon.svg',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/rss.xml',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, follow',
          },
        ],
      },
      {
        source: '/ads.txt',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800',
          },
        ],
      },
      {
        source: '/:path*.xml',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800',
          },
        ],
      },
      {
        source: '/llms.txt',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, follow',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800',
          },
        ],
      },
      {
        source: '/llms-full.txt',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, follow',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800',
          },
        ],
      },
      {
        source: '/blog/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400',
          },
        ],
      },
      {
        source: '/category/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400',
          },
        ],
      },
      {
        source: '/latest-publications',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400',
          },
        ],
      },
      {
        source: '/tools/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400',
          },
        ],
      },
    ];
  },
  }),
};

export default nextConfig;
