import { existsSync } from 'node:fs'
import { mkdir, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ipxCacheDir, ipxCachePath, ipxOptions, ipxSource } from './server/utils/ipxCache'

const initialThemeScript = `{
  let mode
  try { mode = localStorage.getItem('vueuse-color-scheme') } catch {}
  const dark = mode === 'dark' || (mode !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches)
  document.documentElement.classList.add(dark ? 'dark' : 'light')
}`

export default defineNuxtConfig({
  modules: [
    '@nuxtjs/i18n',
    '@nuxtjs/sitemap',
    '@nuxt/content',
    '@nuxt/eslint',
    '@nuxt/image',
    '@vueuse/nuxt',
    'nuxt-schema-org',
  ],

  app: {
    rootId: 'app',
    head: {
      script: [{ innerHTML: initialThemeScript, tagPriority: 'critical' }],
    },
  },

  css: ['@/assets/scss/main.scss'],

  router: {
    options: {
      linkActiveClass: '',
      linkExactActiveClass: '',
    },
  },

  site: { url: process.env.BASE_URL },

  content: {
    renderer: { anchorLinks: false },
    experimental: { sqliteConnector: 'native' },
  },

  runtimeConfig: {
    public: {
      baseURL: process.env.BASE_URL,
      baseEmail: process.env.BASE_EMAIL,
      managerEmail: process.env.MANAGER_EMAIL,
      supportEmail: process.env.SUPPORT_EMAIL,
      baseMobile: process.env.BASE_MOBILE,
      gmapsKey: process.env.GMAPS_KEY,
      gmapsId: process.env.GMAPS_ID,
    },
  },

  devServer: { port: 3001 },

  features: { inlineStyles: true },

  compatibilityDate: '2025-08-08',

  vite: {
    optimizeDeps: {
      include: [
        'vue3-google-map',
      ],
    },
  },

  hooks: {
    'nitro:init'(nitro) {
      const ipxSources = new Set<string>()

      nitro.hooks.hook('prerender:generate', async (route) => {
        if (route.error || !route.data) return

        const source = ipxSource(route.route)
        if (source) ipxSources.add(source)

        const path = await ipxCachePath(route.route)
        if (!path || existsSync(path)) return

        await mkdir(ipxCacheDir, { recursive: true })
        await writeFile(path, Buffer.from(route.data))
      })

      nitro.hooks.hook('compiled', async () => {
        await Promise.all([...ipxSources].map(source => rm(join(nitro.options.output.publicDir, source), { force: true })))
      })
    },
  },

  eslint: { config: { stylistic: true } },

  i18n: {
    defaultLocale: 'fr',
    locales: [
      { code: 'fr', language: 'fr-FR', file: 'fr-FR.yaml' },
      { code: 'en', language: 'en-US', file: 'en-US.yaml' },
      { code: 'ar', language: 'ar-DZ', file: 'ar-DZ.yaml', dir: 'rtl' },
    ],
    detectBrowserLanguage: false,
    skipSettingLocaleOnNavigate: true,
    baseUrl: process.env.BASE_URL,
  },

  image: {
    screens: {
      xs: 374,
      sm: 424,
      md: 767,
      lg: 1023,
      xl: 1279,
      xxl: 1439,
    },
    ipx: ipxOptions,
  },

  sitemap: {
    autoLastmod: false,
    xsl: false,
    discoverImages: false,
  },
})
