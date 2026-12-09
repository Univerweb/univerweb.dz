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

const { data: items } = await useAsyncData(
  () => `testimonials-${locale.value}`,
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
    <div class="columns-1">
      <component :is="headlineTag || 'h1'" id="testimonials-title" class="h1">
        {{ testimonials.headline }}
      </component>
      <p class="lead">
        {{ testimonials.lead }}
      </p>
    </div>

    <ul class="card-group card-group-wide card-group-3">
      <li v-for="item in items" :key="item.path" class="card-testimonial">
        <TestimonialQuote :testimonial="item.testimonial" :company="item.title" short />
        <NuxtLink :to="item.path" class="btn" :aria-label="t('ariaLabels.viewProject', { client: item.title })">
          {{ t('actions.viewProject') }}
          <IconNext />
        </NuxtLink>
      </li>
    </ul>
  </section>
</template>
