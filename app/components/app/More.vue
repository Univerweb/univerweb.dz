<script setup lang="ts">
defineProps<{
  path: string
  label: string
  outline?: boolean
}>()
</script>

<template>
  <div class="more">
    <NuxtLinkLocale :to="path" :class="['btn', { 'btn-outline': outline }]">
      {{ label }}
      <IconNext v-if="!outline" />
    </NuxtLinkLocale>
  </div>
</template>
