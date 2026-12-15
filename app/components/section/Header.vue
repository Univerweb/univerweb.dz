<script setup lang="ts">
defineProps<{
  id: string
  headline: string
  lead?: string
  tag?: string
  large?: boolean
}>()
</script>

<template>
  <div class="columns-1">
    <component :is="tag || 'h2'" :id v-bind="large && tag !== 'h1' ? { class: 'h1' } : {}">
      {{ headline }}
    </component>
    <p v-if="lead" class="lead">
      {{ lead }}
    </p>
  </div>
</template>
