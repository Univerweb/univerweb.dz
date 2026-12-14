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

const { locale } = useI18n()

const { data: projects } = await useAsyncData(
  () => `projects-${locale.value}-${props.limit || 'all'}`,
  async () => {
    const [translated, common] = await Promise.all([
      queryCollection(`project_${locale.value}`)
        .select('path', 'stem', 'title', 'description', 'createdAt', 'updatedAt')
        .order('stem', 'DESC')
        .limit(props.limit || 0)
        .all(),
      queryCollection('project')
        .select('path', 'category', 'tags')
        .all(),
    ])

    const commonMap = new Map(common.map(item => [item.path.split('/').pop(), item]))

    const filteredTranslated = translated.filter((translatedData) => {
      const slug = translatedData.path.split('/').pop()
      return commonMap.has(slug)
    })

    return filteredTranslated.map((translatedData) => {
      const slug = translatedData.path.split('/').pop()
      const commonData = commonMap.get(slug)!

      return { translated: translatedData, common: commonData }
    })
  },
  { watch: [locale] },
)
</script>

<template>
  <section id="realisations" class="container" aria-labelledby="realisations-title">
    <div class="columns-1">
      <component :is="headlineTag || 'h1'" id="realisations-title" class="h1">
        {{ realisations.headline }}
      </component>
      <p class="lead">
        {{ realisations.lead }}
      </p>
    </div>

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
