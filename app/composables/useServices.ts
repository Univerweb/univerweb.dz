export function useServices() {
  const { locale } = useI18n()

  return useAsyncData(
    () => `services-${locale.value}`,
    () => queryCollection(`service_${locale.value}`)
      .select('icon', 'title', 'description', 'cta', 'path')
      .all(),
    { watch: [locale] },
  )
}
