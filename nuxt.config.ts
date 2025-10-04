import Aura from "@primeuix/themes/aura";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  modules: [
    "@pinia/nuxt",
    "@primevue/nuxt-module",
    "@pinia-plugin-persistedstate/nuxt",
    "@nuxtjs/i18n",
  ],
  primevue: {
    options: {
      theme: {
        preset: Aura,
      },
    },
  },
  i18n: {
    locales: [
      { code: "es", file: "es.json" },
      { code: "en", file: "en.json" },
    ],
    langDir: "locales",
    defaultLocale: "es",
  },
});
