<script setup lang="ts">
import type { Collections } from '@nuxt/content'

const props = defineProps<{
  consent: Collections['contact_fr' | 'contact_en' | 'contact_ar']['map']
}>()

const showMap = ref(false)
const failed = ref(false)
const message = computed(() => failed.value ? props.consent.failure : props.consent)

function show() {
  failed.value = false
  showMap.value = true
}

function fail() {
  failed.value = true
  showMap.value = false
}

const ContactMapView = defineAsyncComponent({
  loader: () => import('./MapView.vue'),
  loadingComponent: { render: () => h('div', { id: 'map' }) },
  delay: 0,
  onError: (_error, _retry, stop) => {
    fail()
    stop()
  },
  suspensible: false,
})
</script>

<template>
  <section class="container container-flush-top" aria-labelledby="map-title">
    <ContactMapView v-if="showMap" @fail="fail" />
    <div v-else id="map" class="map-consent" :role="failed ? 'alert' : undefined">
      <IconExperience />
      <h2 id="map-title" class="h3">
        {{ message.headline }}
      </h2>
      <p>
        {{ message.text }}
      </p>
      <button type="button" class="btn" @click="show">
        {{ message.cta }}
        <IconNext />
      </button>
    </div>
  </section>
</template>
