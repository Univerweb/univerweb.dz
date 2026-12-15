export function useArticles(limit?: number) {
  const { locale } = useI18n()

  return useAsyncData(
    () => `articles-${locale.value}-${limit || 'all'}`,
    () => queryCollection(`article_${locale.value}`)
      .order('stem', 'DESC')
      .select('path', 'title', 'description', 'alt', 'tags')
      .limit(limit || 0)
      .all(),
    { watch: [locale] },
  )
}
