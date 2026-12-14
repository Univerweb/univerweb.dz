<script setup lang="ts">
const { locale, t } = useI18n()
const { baseUrl } = useUrl()
const { withYears } = useYears()

const { data: home } = await useAsyncData(
  () => `home-${locale.value}`,
  () => queryCollection(`home_${locale.value}`)
    .select('title', 'description', 'hero', 'sectionRealisation', 'sectionPrestations', 'sectionTestimonials', 'sectionBlog')
    .first(),
  { watch: [locale] },
)

useSeo({
  page: 'home',
  title: () => home.value!.title,
  description: () => home.value!.description,
})

useSchemaOrg([
  defineWebPage({
    about: { '@id': baseUrl('/#identity') },
  }),
])
</script>

<template>
  <main v-if="home">
    <section class="container hero" aria-labelledby="intro-title">
      <div class="columns-1">
        <h1 id="intro-title">
          {{ home.hero.headline }}
        </h1>
        <p class="lead">
          {{ withYears(home.hero.lead) }}
        </p>
        <div class="hero-actions">
          <NuxtLinkLocale :to="home.hero.cta.path" class="btn">
            {{ home.hero.cta.label }}
            <IconNext />
          </NuxtLinkLocale>
          <NuxtLinkLocale :to="home.hero.link.path" class="btn btn-outline">
            {{ home.hero.link.label }}
            <IconNext />
          </NuxtLinkLocale>
        </div>
      </div>
      <NuxtLinkLocale to="/#realisations" :aria-label="t('ariaLabels.scrollToProjects')" class="btn btn-icon">
        <IconArrow />
      </NuxtLinkLocale>
    </section>

    <LazyRealisationCardGroup
      headline-tag="h2"
      title-tag="h3"
      :limit="6"
      order="desc"
      :realisations="home.sectionRealisation"
    />

    <LazyPrestationCardGroup
      headline-tag="h2"
      title-tag="h3"
      wide
      :prestations="home.sectionPrestations"
    />

    <LazyTestimonialGroup
      v-if="home.sectionTestimonials"
      headline-tag="h2"
      :limit="6"
      order="desc"
      :testimonials="home.sectionTestimonials"
    />

    <LazyArticleCardGroup
      headline-tag="h2"
      title-tag="h3"
      :limit="2"
      :blog="home.sectionBlog"
    />

    <LazyAppRequest tag="section" link-class="h1" />
  </main>
</template>
