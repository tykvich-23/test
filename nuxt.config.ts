// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: [
    '~/assets/styles/normalize.scss',
    '~/assets/styles/global.scss'
  ],
  runtimeConfig: {
    public: {
      api: 'https://test-task-api.tapir.ws',
    }
  }
})
