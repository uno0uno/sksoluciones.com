export default defineNuxtConfig({
  ssr: true,
  nitro: {
    preset: 'node-server',
    prerender: {
      crawlLinks: true,
      routes: ['/blog'],
    },
  },
  routeRules: {
    '/': { prerender: true },
    '/blog': { prerender: true },
    '/blog/**': { prerender: true },
    '/landing/asesoria-legal-gratis': {
      redirect: { to: '/landing/asesoria-inicial', statusCode: 301 }
    }
  },
  runtimeConfig: {
    apiKey: process.env.NUXT_API_KEY || '',
    awsAccessKeyId: process.env.NUXT_PRIVATE_AWS_ACCES_KEY_ID || '',
    awsSecretAccessKey: process.env.NUXT_PRIVATE_AWS_SECRET_ACCESS_KEY || '',
    awsRegion: process.env.NUXT_PRIVATE_AWS_REGION || '',
    emailFrom: process.env.NUXT_PRIVATE_EMAIL_FROM || '',
    jwtSecret: process.env.NUXT_PRIVATE_JWT_SECRET || '',
    privateKeyEncrypter: process.env.NUXT_PRIVATE_PRIVATE_KEY_ENCRYPTER || '',
    tokenBackend: process.env.NUXT_PRIVATE_TOKEN_BACKEND || '',
    backendBaseUrl: process.env.NUXT_PRIVATE_BACKEND_BASE_URL || '',
    discordSkLeadsWebhookUrl: process.env.NUXT_PRIVATE_DISCORD_SK_LEADS_WEBHOOK_URL || '',
    public: {
      baseUrl: process.env.NUXT_PUBLIC_BASE_URL || '',
      nameSite: process.env.NUXT_PRIVATE_NAME_SITE || 'SK Soluciones',
      xNameUser: process.env.NUXT_PRIVATE_X_NAME || '',
      gtmContainerId: process.env.NUXT_PUBLIC_GTM_CONTAINER_ID || '',
      publicKeyEncrypter: process.env.NUXT_PUBLIC_PUBLIC_KEY_ENCRYPTER || '',
      skWhatsapp: process.env.NUXT_PUBLIC_SK_WHATSAPP || ''
      // Organization/WebPage de SK se construyen en utils/skOrganization.ts.
      // No declarar NUXT_PUBLIC_ORGANIZATION_* ni NUXT_PUBLIC_WEBPAGE_*:
      // son variables heredadas de Waro Labs y se filtran al payload Nuxt.
    }
  },
  app: {
    head: {
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { charset: 'utf-8' },
        { name: 'robots', content: 'index, follow' },
        {
          name: 'google-site-verification',
          content: process.env.NUXT_PUBLIC_GOOGLE_SITE_VERIFICATION || ''
        }
      ],
      htmlAttrs: {
        lang: 'es'
      }
    }
  },
  modules: [
    '@nuxtjs/robots'
  ],
  site: {
    url: (process.env.NUXT_PUBLIC_BASE_URL || '').replace(/\/$/, '') || 'http://localhost:3000'
  },
  robots: {
    credits: false,
    sitemap: `${(process.env.NUXT_PUBLIC_BASE_URL || 'http://localhost:3000').replace(/\/$/, '')}/sitemap.xml`,
    groups: [
      {
        userAgents: ['*'],
        allow: ['/'],
        disallow: ['/api/*']
      },
      {
        userAgents: ['GPTBot'],
        disallow: ['/api/*'],
        allow: ['/']
      }
    ]
  },
  head: {
    link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }]
  },
  devtools: { enabled: true },
  css: ['~/assets/css/main.scss'],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {}
    }
  }
})