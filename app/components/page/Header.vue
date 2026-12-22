<script setup lang="ts">
defineProps<{
  id: string
  title: string
}>()
</script>

<template>
  <header class="container columns-1">
    <slot name="before" />
    <h1 :id>
      {{ title }}
    </h1>
    <slot />
  </header>
</template>
