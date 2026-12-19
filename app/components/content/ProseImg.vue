<script setup lang="ts">
defineProps<{
  src: string
  alt?: string
}>()
</script>

<template>
  <NuxtPicture
    :src
    :alt="alt ?? ''"
    sizes="310px xs:360px sm:735px md:544px lg:816px"
    format="avif,webp"
    legacy-format="webp"
    loading="lazy"
  />
</template>
