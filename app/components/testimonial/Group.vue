<script setup lang="ts">
const props = defineProps<{
  limit?: number
  order?: 'asc' | 'desc'
  headlineTag?: string
  testimonials: {
    headline: string
    lead: string
  }
}>()

const { locale, t } = useI18n()

const { active, goTo } = useSlider()

const { data: items } = await useAsyncData(
  () => `testimonials-${locale.value}-${props.limit || 'all'}-${props.order || 'desc'}`,
  async () => {
    const projects = await queryCollection(`project_${locale.value}`)
      .select('path', 'title', 'testimonial')
      .where('testimonial', 'IS NOT NULL')
      .all()

    return projects
      .flatMap(({ path, title, testimonial }) => testimonial ? [{ path, title, testimonial }] : [])
      .sort((a, b) => {
        const gap = new Date(a.testimonial.receivedAt).getTime() - new Date(b.testimonial.receivedAt).getTime()
        return props.order === 'asc' ? gap : -gap
      })
      .slice(0, props.limit)
  },
  { watch: [locale] },
)
</script>

<template>
  <section v-if="items?.length" id="testimonials" class="container testimonials" aria-labelledby="testimonials-title">
    <SectionHeader
      id="testimonials-title"
      :tag="headlineTag || 'h1'"
      :headline="testimonials.headline"
      :lead="testimonials.lead"
      large
    />

    <ul ref="list" class="card-group card-group-scroll card-group-wide card-group-3">
      <li v-for="item in items" :key="item.path" class="card-testimonial">
        <TestimonialQuote :testimonial="item.testimonial" :company="item.title" short />
        <NuxtLink :to="item.path" class="btn" :aria-label="t('ariaLabels.viewProject', { client: item.title })">
          {{ t('actions.viewProject') }}
          <IconNext />
        </NuxtLink>
      </li>
    </ul>
    <AppSliderDots :count="items.length" :active @select="goTo" />
  </section>
</template>
