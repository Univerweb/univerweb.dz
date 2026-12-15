<script setup lang="ts">
defineProps<{
  path: string
  label: string
}>()
</script>

<template>
  <NuxtLinkLocale :to="path" class="card card-more">
    <span class="btn">
      {{ label }}
      <IconNext />
    </span>
  </NuxtLinkLocale>
</template>
