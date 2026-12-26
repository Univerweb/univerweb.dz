<script setup lang="ts">
const { path, params: { slug } } = useRoute()
const { locale, t } = useI18n()
const localePath = useLocalePath()
const { baseUrl } = useUrl()

const [{ data: article }, { data: related, error: relatedError }] = await Promise.all([
  useAsyncData(
    () => `article-${locale.value}-${slug}`,
    () => queryCollection(`article_${locale.value}`)
      .select('path', 'title', 'description', 'alt', 'createdAt', 'updatedAt', 'tags', 'author', 'body')
      .path(localePath(path))
      .first(),
    { watch: [locale] },
  ),

  useRelatedArticles(String(slug)),
])

if (!article.value) {
  throw createError({
    status: 404,
    statusText: 'Page Not Found',
    fatal: true,
  })
}

if (relatedError.value) {
  throw relatedError.value
}

useSeo({
  page: { name: 'blog', slug: true },
  title: () => article.value!.title,
  description: () => article.value!.description,
  ogImageAlt: () => article.value!.alt,
})

const author = article.value.author
const authorIsFounder = !!author && founder.sameAs.includes(author.url)

useSchemaOrg([
  defineArticle(computed(() => ({
    '@type': 'BlogPosting' as const,
    'headline': article.value!.title,
    'description': article.value!.description,
    'datePublished': schemaDate(article.value!.createdAt),
    'dateModified': schemaDate(article.value!.updatedAt),
    'keywords': article.value!.tags,
    'articleSection': [t('navigation.menu.blog')],
    'author': authorIsFounder
      ? { '@id': baseUrl('/#founder') }
      : author
        ? { '@type': 'Person' as const, 'name': author.name, 'url': author.url }
        : { '@id': baseUrl('/#identity') },
    'publisher': { '@id': baseUrl('/#identity') },
  }))),
])
</script>

<template>
  <main v-if="article" class="blog">
    <article aria-labelledby="article-title">
      <PageHeader
        id="article-title"
        :title="article.title"
      >
        <template #before>
          <ul class="tags">
            <li v-for="tag in article.tags" :key="tag">
              {{ tag }}
            </li>
          </ul>
        </template>

        <dl class="meta">
          <AppDate :label="t('blog.createdAt')" :date="article.createdAt" />

          <AppDate v-if="article.createdAt !== article.updatedAt" :label="t('blog.updatedAt')" :date="article.updatedAt" />

          <div>
            <dt>{{ t('blog.author') }}&nbsp;</dt>
            <dd>
              <a
                v-if="article.author && article.author.name && article.author.url"
                :href="article.author.url"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="t('ariaLabels.author', { name: `@${article.author.name}` })"
              >
                @{{ article.author.name }}
              </a>
              <span v-else>
                @{{ t('site.name') }}
              </span>
            </dd>
          </div>
        </dl>
      </PageHeader>

      <AppPicture
        :picture="article"
        type="banner"
        priority
        class="banner"
      />

      <ContentRenderer
        :value="article"
        class="container container-narrow content"
      />
    </article>

    <LazyArticleShare :title="article.title" :path="baseUrl(path)" />

    <aside v-if="related" class="container" aria-labelledby="related">
      <SectionHeader id="related" :headline="t('headings.relatedArticles')" />
      <div class="card-group">
        <ArticleCard v-for="card in related" :key="card.path" :card title-tag="h3" />
      </div>
    </aside>

    <LazyAppRequest />
  </main>
</template>
