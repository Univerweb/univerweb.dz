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
      <cite>
        {{ testimonial.name }}
      </cite>
      <span>
        {{ t('testimonial.byline', { role: testimonial.role, company }) }}
      </span>
    </figcaption>
  </figure>
</template>
