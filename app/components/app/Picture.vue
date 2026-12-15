<script setup lang="ts">
type PictureType = 'thumbnail' | 'banner' | 'preview'

const props = defineProps<{
  picture: { path: string, alt?: string }
  type?: PictureType
  alt?: string
  sizes?: string
  priority?: boolean
}>()

const defaultSizes: Record<PictureType, string> = {
  thumbnail: '310px xs:360px sm:702px md:448px xl:560px',
  banner: 'xs:100vw sm:100vw md:100vw lg:100vw xl:100vw xxl:1400px',
  preview: '310px xs:360px sm:702px md:448px xl:560px',
}

const localePath = useLocalePath()

const src = computed(() => `/images${localePath(props.picture.path, 'fr')}_${props.type || 'thumbnail'}.webp`)
</script>

<template>
  <NuxtPicture
    :src
    :alt="alt ?? picture.alt ?? ''"
    :sizes="sizes || defaultSizes[type || 'thumbnail']"
    format="avif,webp"
    legacy-format="webp"
    :loading="priority ? 'eager' : 'lazy'"
    :preload="priority && { fetchPriority: 'high' }"
    :img-attrs="priority ? { fetchpriority: 'high' } : undefined"
  />
</template>
