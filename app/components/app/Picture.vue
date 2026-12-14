<script setup lang="ts">
defineProps<{
  picture: { path: string, alt?: string }
  type?: 'thumbnail' | 'banner' | 'preview'
  sizes?: string
  priority?: boolean
}>()

const localePath = useLocalePath()
</script>

<template>
  <NuxtPicture
    :src="`/images${localePath(picture.path, 'fr')}_${type || 'thumbnail'}.webp`"
    :alt="picture.alt || ''"
    :sizes="sizes || (type === 'banner' ? 'xs:100vw sm:100vw md:100vw lg:100vw xl:100vw xxl:1400px' : '310px xs:360px sm:702px md:448px xl:560px')"
    format="avif,webp"
    legacy-format="webp"
    :loading="priority ? 'eager' : 'lazy'"
    :preload="priority && { fetchPriority: 'high' }"
    :img-attrs="priority ? { fetchpriority: 'high' } : undefined"
  />
</template>
