<script setup lang="ts">
const { locale, t } = useI18n()
const { baseUrl } = useUrl()
const { withYears } = useYears()

const { data: agence } = await useAsyncData(
  () => `agence-${locale.value}`,
  () => queryCollection(`agence_${locale.value}`)
    .select('title', 'description', 'headline', 'lead', 'method', 'choose', 'founder')
    .first(),
  { watch: [locale] },
)

useSeo({
  page: 'agence',
  title: () => agence.value!.title,
  description: () => agence.value!.description,
})

useSchemaOrg([
  defineWebPage({
    '@type': 'AboutPage',
    'about': { '@id': baseUrl('/#identity') },
    'mentions': { '@id': baseUrl('/#founder') },
  }),
])
</script>

<template>
  <main v-if="agence">
    <PageHero :headline="agence.headline" :lead="agence.lead" />

    <section class="container" aria-labelledby="method-title">
      <SectionHeader id="method-title" :headline="agence.method.headline" />
      <ol class="columns-4">
        <li v-for="(method, index) in agence.method.list" :key="index" class="big-count">
          <h3>{{ method.title }}</h3>
          <p>
            {{ method.description }}
          </p>
        </li>
      </ol>
    </section>

    <section class="container" aria-labelledby="choose-title">
      <SectionHeader id="choose-title" :headline="agence.choose.headline" />
      <div class="columns-2">
        <div v-for="(choose, index) in agence.choose.list" :key="index">
          <component :is="choose.icon" class="icon-accent" />
          <h3>{{ choose.title }}</h3>
          <p>
            {{ withYears(choose.description) }}
          </p>
        </div>
      </div>
    </section>

    <section class="container columns-split founder" aria-labelledby="founder-title">
      <AppPicture :picture="{ path: '/agence/houssem-nedjar', alt: t('alt.founder') }" sizes="256px lg:512px" />
      <div>
        <h2 id="founder-title">
          {{ agence.founder.headline }}
        </h2>
        <p v-for="(paragraph, index) in agence.founder.bio" :key="index">
          {{ paragraph }}
        </p>
        <p class="signature">
          <span>
            {{ agence.founder.name }}
          </span>
          <span>
            {{ t('testimonial.byline', { role: agence.founder.role, company: t('site.name') }) }}
          </span>
        </p>
      </div>
    </section>

    <LazyAppRequest />
  </main>
</template>
