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
    <span class="big-count" aria-hidden="true">
      “
    </span>
    <blockquote>
      <p>
        {{ short && testimonial.excerpt || testimonial.quote }}
      </p>
    </blockquote>
    <figcaption>
      <cite>
        {{ testimonial.name }}
      </cite>
      <span>
        {{ t('testimonial.byline', { role: testimonial.role, company }) }}
      </span>
    </figcaption>
  </figure>
</template>
