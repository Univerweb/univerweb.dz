<script setup lang="ts">
defineProps<{
  tag?: string
  titleClass?: string
}>()

const { t } = useI18n()
</script>

<template>
  <component :is="tag || 'aside'" class="container request" aria-labelledby="request-title">
    <h2 id="request-title" :class="titleClass">
      {{ t('actions.requestMeeting.headline') }}
    </h2>
    <NuxtLinkLocale to="contact" class="btn">
      {{ t('actions.requestMeeting.text') }}
      <IconNext />
    </NuxtLinkLocale>
  </component>
</template>
