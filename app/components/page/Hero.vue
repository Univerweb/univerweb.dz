<script setup lang="ts">
defineProps<{
  headline: string
  lead: string
  full?: boolean
}>()
</script>

<template>
  <section :class="full ? 'container hero' : 'container'" aria-labelledby="intro-title">
    <div class="columns-1">
      <h1 id="intro-title">
        {{ headline }}
      </h1>
      <p class="lead">
        {{ lead }}
      </p>
      <slot />
    </div>
    <slot name="after" />
  </section>
</template>
