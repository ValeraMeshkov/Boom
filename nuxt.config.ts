// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-03-13',
  devtools: { enabled: true },

  // Компоненты: имя по имени файла, без префикса пути (AppContainer, AboutSection и т.д.)
  components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
  ],

  // SSG — статическая генерация для моментальной загрузки
  ssr: true,
  routeRules: {
    '/': { prerender: true },
    '/**': { prerender: true },
    '/images/**': { headers: { 'Cache-Control': 'public, max-age=31536000, immutable' } },
  },
  nitro: {
    prerender: { crawlLinks: true, failOnError: false },
    routeRules: {
      '/**': {
        headers: {
          'X-Content-Type-Options': 'nosniff',
          'X-Frame-Options': 'DENY',
          'Referrer-Policy': 'strict-origin-when-cross-origin',
        },
      },
    },
  },

  // TypeScript
  typescript: {
    strict: true,
    typeCheck: true,
  },

  // Стили — в каждом Vue-компоненте; переменные/миксины в assets/scss

  runtimeConfig: {
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || '',
      telegramUrl: process.env.NUXT_PUBLIC_TELEGRAM_URL || 'https://t.me/',
      instagramUrl: process.env.NUXT_PUBLIC_INSTAGRAM_URL || 'https://instagram.com/',
    },
  },

  // Base URL для GitHub Pages (например /Boom/) или '/' локально
  app: {
    baseURL: process.env.NUXT_APP_BASE_URL || '/',
    head: {
      htmlAttrs: { lang: 'ru' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      title: 'Взрывные подарки — открытки и подарки с сюрпризом внутри',
      meta: [
        { name: 'description', content: 'Взрывные открытки и подарки с эффектом взрыва. Дарите эмоции — сюрприз в каждой коробке. Заказ в Telegram и Instagram.' },
        { name: 'format-detection', content: 'telephone=no' },
        { name: 'theme-color', content: '#1a3a32' },
        { name: 'referrer', content: 'strict-origin-when-cross-origin' },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'ru_RU' },
      ],
    },
  },

  // Оптимизация производительности
  experimental: {
    inlineRouteRules: true,
  },
})
