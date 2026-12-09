<script setup lang="ts">
defineProps<{
  testimonial: {
    quote: string
    excerpt?: string
    name: string
    role: string
  }
  company: string
  short?: boolean
}>()

const { t } = useI18n()
</script>

<template>
  <figure class="testimonial">
    <IconQuote />
    <blockquote>
      <p>
        {{ short && testimonial.excerpt || testimonial.quote }}
      </p>
    </blockquote>
    <figcaption>
      <span class="name">
        {{ testimonial.name }}
      </span>
      <span>
        {{ t('testimonial.byline', { role: testimonial.role, company }) }}
      </span>
    </figcaption>
  </figure>
</template>
