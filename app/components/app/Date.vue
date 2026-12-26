<script setup lang="ts">
defineProps<{
  label: string
  date: string
}>()

const { locale } = useI18n()
const head = useLocaleHead()
</script>

<template>
  <div>
    <dt>{{ label }}&nbsp;</dt>
    <dd>
      <NuxtTime
        :datetime="date"
        time-zone="UTC"
        :locale="head.htmlAttrs.lang"
        :date-style="locale === 'ar' ? 'long' : 'medium'"
      />
    </dd>
  </div>
</template>
