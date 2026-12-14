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

const { locale } = useI18n()

const { data: articles } = await useAsyncData(
  () => `articles-${locale.value}-${props.limit || 'all'}`,
  () => queryCollection(`article_${locale.value}`)
    .select('path', 'stem', 'title', 'description', 'createdAt', 'updatedAt', 'alt', 'tags', 'author')
    .order('stem', 'DESC')
    .limit(props.limit || 0)
    .all(),
  { watch: [locale] },
)
</script>

<template>
  <section id="blog" class="container" aria-labelledby="blog-title">
    <div class="columns-1">
      <component :is="headlineTag || 'h1'" id="blog-title" class="h1">
        {{ blog.headline }}
      </component>
      <p class="lead">
        {{ blog.lead }}
      </p>
    </div>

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
