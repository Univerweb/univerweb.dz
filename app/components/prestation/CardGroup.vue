<script setup lang="ts">
defineProps<{
  headlineTag?: string
  titleTag?: string
  columns?: 3 | 4
  prestations: {
    headline: string
    lead: string
  }
}>()

const { path } = useRoute()
const { locale } = useI18n()

const { data: services } = await useAsyncData(
  `services-${path}`,
  () => queryCollection(`service_${locale.value}`)
    .select('icon', 'title', 'description', 'cta', 'path')
    .all(),
  { watch: [locale] },
)
</script>

<template>
  <section id="prestations" class="container" aria-labelledby="prestations-title">
    <div class="columns-1">
      <component :is="headlineTag || 'h1'" id="prestations-title" class="h1">
        {{ prestations.headline }}
      </component>
      <p class="lead">
        {{ prestations.lead }}
      </p>
    </div>

    <div :class="['card-group', 'card-group-wide', `card-group-${columns || 4}`]">
      <PrestationCard v-for="card in services" :key="card.path" :title-tag="titleTag || 'h2'" :card />
    </div>
  </section>
</template>
