// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/ui',
    '@nuxt/test-utils',
    '@nuxtjs/i18n',
    '@vite-pwa/nuxt'
  ],
  pwa: {
    registerType: 'autoUpdate',
    injectRegister: 'auto',
    includeAssets: ['icons/*'],
    manifest: {
      name: 'Портфолио — Антон Крастелев',
      short_name: 'AK Portfolio',
      description: 'Личное портфолио фронтенд‑разработчика Антона Крастелева: Nuxt 4, Vue 3, TypeScript, Pinia.',
      start_url: '/',
      scope: '/',
      display: 'standalone',
      orientation: 'portrait',
      lang: 'ru',
      dir: 'ltr',
      theme_color: '#ffffff',
      background_color: '#ffffff',
      categories: ['portfolio', 'business', 'productivity'],
      icons: [
        {
          src: '/icons/favicon-192x192.png',
          sizes: '192x192',
          type: 'image/png'
        },
        {
          src: '/icons/favicon-256x256.png',
          sizes: '256x256',
          type: 'image/png'
        },
        {
          src: '/icons/favicon-384x384.png',
          sizes: '384x384',
          type: 'image/png'
        },
        {
          src: '/icons/favicon-512x512.png',
          sizes: '512x512',
          type: 'image/png'
        },
        {
          src: '/icons/maskable-192x192.png',
          sizes: '192x192',
          type: 'image/png',
          purpose: 'maskable any'
        },
        {
          src: '/icons/maskable-512x512.png',
          sizes: '512x512',
          type: 'image/png',
          purpose: 'maskable any'
        }
      ],
      shortcuts: [
        {
          name: 'Проекты',
          short_name: 'Проекты',
          url: '/#portfolio',
          description: 'Перейти к проектам'
        },
        {
          name: 'Контакты',
          short_name: 'Контакты',
          url: '/#contact',
          description: 'Связаться со мной'
        }
      ]
    },
    workbox: {
      cleanupOutdatedCaches: true,
      clientsClaim: true,
      skipWaiting: true,
      navigateFallback: '/offline.html',
      navigateFallbackDenylist: [
        /\/_nuxt\//,
        /__nuxt_devtools__/,
        /\.(?:png|jpg|jpeg|svg|gif|webp|avif)$/,
        /^\/api\//
      ],
      globPatterns: ['**/*.{js,css,html,ico,png,svg,webp,avif,woff2}'],
      runtimeCaching: [
        {
          urlPattern: /\.(?:png|jpg|jpeg|svg|gif|webp|avif)$/,
          handler: 'CacheFirst',
          options: {
            cacheName: 'images',
            expiration: { maxEntries: 60, maxAgeSeconds: 60 * 60 * 24 * 30 },
            cacheableResponse: { statuses: [0, 200] }
          }
        },
        {
          urlPattern: /^https:\/\/(?:fonts\.gstatic\.com|fonts\.googleapis\.com)\//,
          handler: 'StaleWhileRevalidate',
          options: {
            cacheName: 'google-fonts',
            cacheableResponse: { statuses: [0, 200] }
          }
        },
        {
          urlPattern: /\/_nuxt\//,
          handler: 'StaleWhileRevalidate',
          options: { cacheName: 'nuxt-assets' }
        }
      ]
    },
    devOptions: {
      enabled: true,
      type: 'module',
      suppressWarnings: true
    }
  },
  i18n: {
    locales: [
      { code: 'en', iso: 'en-US', language: 'en-US', name: 'English' },
      { code: 'ru', iso: 'ru-RU', language: 'ru-RU', name: 'Русский' }
    ],
    defaultLocale: 'en',
    strategy: "prefix",
    
  }
})