<script setup lang="ts">
const { path, params: { slug } } = useRoute()
const { locale, t } = useI18n()
const localePath = useLocalePath()
const { baseUrl } = useUrl()

const [{ data: service }, { data: related }] = await Promise.all([
  useAsyncData(
    () => `service-${locale.value}-${slug}`,
    () => queryCollection(`service_${locale.value}`)
      .select('path', 'seo', 'title', 'description', 'alt', 'createdAt', 'updatedAt', 'intro', 'solutions', 'features', 'process', 'faq')
      .path(localePath(path))
      .first(),
    { watch: [locale] },
  ),

  useAsyncData(
    () => `service-related-${locale.value}-${slug}`,
    () => queryCollection(`service_${locale.value}`)
      .select('icon', 'title', 'description', 'cta', 'path')
      .where('path', '<>', path)
      .all(),
    { watch: [locale] },
  ),
])

if (!service.value) {
  throw createError({
    status: 404,
    statusText: 'Page Not Found',
    fatal: true,
  })
}

useSeo({
  page: { name: 'prestations', slug: true },
  title: () => service.value!.seo.title!,
  description: () => service.value!.seo.description!,
  ogTitle: () => service.value!.seo.title!,
  breadcrumbTitle: () => service.value!.title,
  ogImageAlt: () => service.value!.alt,
  ogImageWidth: 2800,
  ogImageHeight: 1575,
})

useSchemaOrg([
  defineWebPage({
    '@type': ['WebPage', 'FAQPage'],
    'datePublished': () => schemaDate(service.value!.createdAt),
    'dateModified': () => schemaDate(service.value!.updatedAt),
  }),
  defineService({
    name: () => service.value!.title,
    serviceType: () => service.value!.title,
    description: () => service.value!.description,
    provider: { '@id': baseUrl('/#identity') },
    areaServed: 'DZ',
  }),
  ...service.value.faq.questions.map(faq => defineQuestion({
    name: faq.question,
    acceptedAnswer: faq.answer,
  })),
])
</script>

<template>
  <main v-if="service" class="prestations">
    <article aria-labelledby="service-title">
      <header class="container columns-1">
        <AppBack path="prestations" :label="t('navigation.menu.prestations')" />
        <h1 id="service-title">
          {{ service.title }}
        </h1>
      </header>

      <AppPicture
        :picture="service"
        type="banner"
        priority
        class="banner"
      />

      <div class="container columns-1">
        <p class="lead">
          {{ service.description }}
        </p>
        <p v-for="(paragraph, index) in service.intro" :key="index">
          {{ paragraph }}
        </p>
      </div>

      <section class="container columns-split features" aria-labelledby="solutions">
        <h2 id="solutions">
          {{ service.solutions.title }}
        </h2>
        <div>
          <template v-for="solution in service.solutions.list" :key="solution.title">
            <h3>{{ solution.title }}</h3>
            <p>{{ solution.description }}</p>
          </template>
        </div>
      </section>

      <section class="container columns-split tags-group" aria-labelledby="features">
        <h2 id="features">
          {{ service.features.title }}
        </h2>
        <ul class="tags">
          <li v-for="tag in service.features.tags" :key="tag">
            {{ tag }}
          </li>
        </ul>
      </section>

      <section class="container" aria-labelledby="process">
        <SectionHeader id="process" :headline="service.process.title" />
        <ol class="columns-4">
          <li v-for="process in service.process.steps" :key="process.title" class="big-count">
            <h3>{{ process.title }}</h3>
            <p>{{ process.description }}</p>
          </li>
        </ol>
      </section>

      <PrestationFaq :faq="service.faq" />
    </article>

    <aside class="container" aria-labelledby="other">
      <SectionHeader id="other" :headline="t('headings.otherTurnkey')" />
      <div class="card-group card-group-3">
        <PrestationCard v-for="card in related" :key="card.path" title-tag="h3" :card />
      </div>
    </aside>

    <LazyAppRequest />
  </main>
</template>
