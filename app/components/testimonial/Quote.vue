<script setup lang="ts">
defineProps<{
  testimonial: {
    quote: string
    name: string
    role: string
  }
  company: string
}>()

const { t } = useI18n()
</script>

<template>
  <figure class="testimonial">
    <blockquote>
      <p>
        {{ testimonial.quote }}
      </p>
    </blockquote>
    <figcaption>
      <span class="name">
        {{ testimonial.name }}
      </span>
      <span class="label">
        {{ t('testimonial.byline', { role: testimonial.role, company }) }}
      </span>
    </figcaption>
  </figure>
</template>
