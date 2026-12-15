<script setup lang="ts">
defineProps<{
  headlineTag?: string
  titleTag?: string
  wide?: boolean
  slider?: boolean
  prestations: {
    headline: string
    lead: string
  }
}>()

const { data: services } = await useServices()
const { active, goTo } = useSlider()
</script>

<template>
  <section id="prestations" class="container" aria-labelledby="prestations-title">
    <SectionHeader
      id="prestations-title"
      :tag="headlineTag || 'h1'"
      :headline="prestations.headline"
      :lead="prestations.lead"
      large
    />

    <div ref="list" :class="['card-group', { 'card-group-wide card-group-4': wide, 'card-group-scroll': slider }]">
      <PrestationCard v-for="card in services" :key="card.path" :title-tag="titleTag || 'h2'" :card />
    </div>
    <AppSliderDots v-if="slider && services?.length" :count="services.length" :active @select="goTo" />
  </section>
</template>
