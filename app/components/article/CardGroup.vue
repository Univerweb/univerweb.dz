<script setup lang="ts">
const props = defineProps<{
  limit?: number
  headlineTag?: string
  titleTag?: string
  priority?: boolean
  slider?: boolean
  blog: {
    headline: string
    lead: string
    cta?: {
      label: string
      path: string
    }
  }
}>()

const { data: articles } = await useArticles(props.limit)
const { active, goTo } = useSlider()
const slides = computed(() => (articles.value?.length || 0) + (props.slider && props.blog.cta ? 1 : 0))
</script>

<template>
  <section id="blog" class="container" aria-labelledby="blog-title">
    <SectionHeader
      id="blog-title"
      :tag="headlineTag || 'h1'"
      :headline="blog.headline"
      :lead="blog.lead"
      large
    />

    <div ref="list" :class="['card-group', { 'card-group-scroll': slider }]">
      <ArticleCard
        v-for="(card, index) in articles"
        :key="card.path"
        :card
        :title-tag="titleTag || 'h2'"
        :priority="priority && index === 0"
      />
      <AppMoreCard v-if="slider && blog.cta" :path="blog.cta.path" :label="blog.cta.label" />
    </div>
    <AppSliderDots v-if="slider && slides" :count="slides" :active @select="goTo" />

    <LazyAppMore v-if="blog.cta" :path="blog.cta.path" :label="blog.cta.label" />
  </section>
</template>
