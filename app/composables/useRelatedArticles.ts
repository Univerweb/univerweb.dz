export function useRelatedArticles(slug: string) {
  const { locale } = useI18n()
  const localePath = useLocalePath()

  return useAsyncData(
    () => `article-related-${locale.value}-${slug}`,
    async () => {
      const pairs = await queryCollection('article_related').first()
      const slugs = pairs?.articles.find(article => article.slug === slug)?.related ?? []
      const paths = slugs.map(related => localePath(`/blog/${related}`))

      const articles = await queryCollection(`article_${locale.value}`)
        .select('path', 'title', 'description', 'alt', 'tags')
        .where('path', 'IN', paths)
        .all()

      const cards = paths.flatMap(path => articles.find(article => article.path === path) ?? [])

      if (cards.length !== 2) {
        throw createError({
          status: 500,
          statusText: `content/blog/related.yaml : deux articles attendus pour ${slug} (${locale.value}), obtenus : ${cards.length}`,
        })
      }

      return cards
    },
    { watch: [locale] },
  )
}
