<script setup lang="ts">
const props = defineProps<{
  id: string
  label: string
  text?: string | string[]
}>()

const paragraphs = computed(() => [props.text ?? []].flat())
</script>

<template>
  <section :aria-labelledby="id">
    <h2 :id class="label">
      {{ label }}
    </h2>
    <p v-for="paragraph in paragraphs" :key="paragraph">
      {{ paragraph }}
    </p>
    <slot />
  </section>
</template>
