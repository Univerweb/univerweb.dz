export function useUrl() {
  const { locale, defaultLocale } = useI18n()
  const config = useRuntimeConfig()

  if (!config.public.baseURL) {
    throw new Error('BASE_URL n’est pas défini : ajouter la variable au .env ou à l’environnement de génération.')
  }

  const baseUrl = (path: string) => `${config.public.baseURL.replace(/\/+$/, '')}${path}`

  return {
    baseUrl,
    localeBaseUrl: computed(() => locale.value !== defaultLocale ? baseUrl(`/${locale.value}`) : baseUrl('/')),
  }
}
