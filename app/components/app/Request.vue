<script setup lang="ts">
defineProps<{
  tag?: string
  linkClass?: string
}>()

const { t } = useI18n()
</script>

<template>
  <component :is="tag || 'aside'" class="container request" aria-labelledby="request-title">
    <h2 id="request-title" class="label">
      {{ t('actions.requestMeeting.headline') }}
    </h2>
    <NuxtLinkLocale to="contact" :class="`${linkClass || 'h2'} link`">
      {{ t('actions.requestMeeting.text') }}
    </NuxtLinkLocale>
  </component>
</template>
