<script setup lang="ts">
const props = defineProps<{
  website?: string
  offline?: number
  createdAt: string
}>()

const { t } = useI18n()
const onlineFrom = computed(() => new Date(props.createdAt).getUTCFullYear())
</script>

<template>
  <a v-if="website" :href="website" class="link">
    {{ t('actions.visit') }}
  </a>
  <p v-else-if="offline" class="label offline">
    {{ t('realisation.offline', { from: onlineFrom, to: offline }) }}
  </p>
</template>
