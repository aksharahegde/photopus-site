export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  modules: ['@nuxt/fonts'],
  devtools: { enabled: false },

  // The page has nothing interactive: ship HTML + inlined CSS, no Vue runtime.
  features: { noScripts: true, inlineStyles: true },

  nitro: { prerender: { routes: ['/'] } },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'canonical', href: 'https://photopus.akshara.dev/' },
      ],
    },
  },

  fonts: {
    families: [{ name: 'EB Garamond', provider: 'google', weights: [400], styles: ['normal'], subsets: ['latin'], preload: true }],
  },

})
