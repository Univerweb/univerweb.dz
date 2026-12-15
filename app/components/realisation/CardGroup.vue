<script setup lang="ts">
const props = defineProps<{
  limit?: number
  headlineTag?: string
  titleTag?: string
  priority?: boolean
  realisations: {
    headline: string
    lead: string
    cta?: {
      label: string
      path: string
    }
  }
}>()

const { data: projects } = await useProjects(props.limit)
</script>

<template>
  <section id="realisations" class="container" aria-labelledby="realisations-title">
    <SectionHeader
      id="realisations-title"
      :tag="headlineTag || 'h1'"
      :headline="realisations.headline"
      :lead="realisations.lead"
      large
    />

    <div class="card-group">
      <RealisationCard
        v-for="(card, index) in projects"
        :key="card.translated.path"
        :card
        :title-tag="titleTag || 'h2'"
        :priority="priority && index === 0"
      />
    </div>

    <LazyAppMore v-if="realisations.cta" :path="realisations.cta.path" :label="realisations.cta.label" />
  </section>
</template>
