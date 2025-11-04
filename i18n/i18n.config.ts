export default defineI18nConfig(() => ({
  legacy: false,
  locale: "en",
  fallbackLocale: "en",
  missingWarn: false,
  fallbackWarn: false,
  messages: {
    en: {
        welcome: "Welcome",
    },
    ru: {
        welcome: "Добро пожаловать",
    },

  },
  strategy: "prefix",
  vueI18n: {
    legacy: false,
  },
}));
