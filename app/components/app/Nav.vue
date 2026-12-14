<script setup lang="ts">
interface NavLink {
  path: string
  title: string
}

defineProps<{
  prev?: NavLink
  next?: NavLink
  ariaLabel?: string
}>()

const { t } = useI18n()
</script>

<template>
  <nav class="container slug-nav" :aria-label>
    <NuxtLink v-if="prev" :to="prev.path" class="link prev" :data-text="t('navigation.previous')">
      <span>{{ prev.title }}</span>
    </NuxtLink>
    <NuxtLink v-if="next" :to="next.path" class="link next" :data-text="t('navigation.next')">
      <span>{{ next.title }}</span>
    </NuxtLink>
  </nav>
</template>
