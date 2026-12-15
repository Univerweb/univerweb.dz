<script setup lang="ts">
const { locale, t } = useI18n()
const { baseUrl } = useUrl()
const { withYears } = useYears()

const { intro } = useReveal()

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
  <main v-if="home" :class="['home', { intro }]">
    <PageHero :headline="home.hero.headline" :lead="withYears(home.hero.lead)" full>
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
      <template #after>
        <NuxtLinkLocale to="/#realisations" :aria-label="t('ariaLabels.scrollToProjects')" class="btn btn-icon">
          <IconArrow />
        </NuxtLinkLocale>
      </template>
    </PageHero>

    <LazyRealisationCardGroup
      headline-tag="h2"
      title-tag="h3"
      :limit="6"
      slider
      :realisations="home.sectionRealisation"
    />

    <LazyPrestationCardGroup
      headline-tag="h2"
      title-tag="h3"
      wide
      slider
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
      :limit="4"
      slider
      :blog="home.sectionBlog"
    />

    <LazyAppRequest tag="section" link-class="h1" />
  </main>
</template>
