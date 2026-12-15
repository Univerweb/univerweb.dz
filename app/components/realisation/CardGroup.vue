<script setup lang="ts">
const props = defineProps<{
  limit?: number
  headlineTag?: string
  titleTag?: string
  priority?: boolean
  slider?: boolean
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
const { active, goTo } = useSlider()
const slides = computed(() => (projects.value?.length || 0) + (props.slider && props.realisations.cta ? 1 : 0))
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

    <div ref="list" :class="['card-group', { 'card-group-scroll': slider }]">
      <RealisationCard
        v-for="(card, index) in projects"
        :key="card.translated.path"
        :card
        :title-tag="titleTag || 'h2'"
        :priority="priority && index === 0"
      />
      <AppMoreCard v-if="slider && realisations.cta" :path="realisations.cta.path" :label="realisations.cta.label" />
    </div>
    <AppSliderDots v-if="slider && slides" :count="slides" :active @select="goTo" />

    <LazyAppMore v-if="realisations.cta" :path="realisations.cta.path" :label="realisations.cta.label" />
  </section>
</template>
