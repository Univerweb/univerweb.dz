<script setup lang="ts">
const props = defineProps<{
  limit?: number
  headlineTag?: string
  titleTag?: string
  priority?: boolean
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

    <div class="card-group">
      <ArticleCard
        v-for="(card, index) in articles"
        :key="card.path"
        :card
        :title-tag="titleTag || 'h2'"
        :priority="priority && index === 0"
      />
    </div>

    <LazyAppMore v-if="blog.cta" :path="blog.cta.path" :label="blog.cta.label" />
  </section>
</template>
