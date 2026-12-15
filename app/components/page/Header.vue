<script setup lang="ts">
defineProps<{
  id: string
  title: string
  backPath: string
  backLabel: string
}>()
</script>

<template>
  <header class="container columns-1">
    <AppBack :path="backPath" :label="backLabel" />
    <slot name="before" />
    <h1 :id>
      {{ title }}
    </h1>
    <slot />
  </header>
</template>
