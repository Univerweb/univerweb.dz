export function useContact() {
  const { locale } = useI18n()

  return useAsyncData(
    () => `contact-shared-${locale.value}`,
    () => queryCollection(`contact_${locale.value}`)
      .select('footer', 'address', 'platforms')
      .first(),
    { watch: [locale] },
  )
}
