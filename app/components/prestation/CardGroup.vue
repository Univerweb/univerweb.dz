<script setup lang="ts">
defineProps<{
  headlineTag?: string
  titleTag?: string
  wide?: boolean
  prestations: {
    headline: string
    lead: string
  }
}>()

const { data: services } = await useServices()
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

    <div :class="['card-group', { 'card-group-wide card-group-4': wide }]">
      <PrestationCard v-for="card in services" :key="card.path" :title-tag="titleTag || 'h2'" :card />
    </div>
  </section>
</template>
