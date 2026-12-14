<script setup lang="ts">
import type { Collections } from '@nuxt/content'

defineProps<{
  consent: Collections['contact_fr' | 'contact_en' | 'contact_ar']['map']
}>()

const showMap = ref(false)

const ContactMapView = defineAsyncComponent({
  loader: () => import('./MapView.vue'),
  loadingComponent: { render: () => h('div', { id: 'map' }) },
  delay: 0,
  suspensible: false,
})
</script>

<template>
  <section class="container container-flush-top" aria-labelledby="map-title">
    <ContactMapView v-if="showMap" />
    <div v-else id="map" class="map-consent">
      <IconExperience />
      <h2 id="map-title" class="h3">
        {{ consent.headline }}
      </h2>
      <p>
        {{ consent.text }}
      </p>
      <button type="button" class="btn" @click="showMap = true">
        {{ consent.cta }}
        <IconNext />
      </button>
    </div>
  </section>
</template>
