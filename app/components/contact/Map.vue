<script setup lang="ts">
import type { Collections } from '@nuxt/content'
import { GoogleMap, CustomMarker } from 'vue3-google-map'

defineProps<{
  consent: Collections['contact_fr' | 'contact_en' | 'contact_ar']['map']
}>()

const { t } = useI18n()
const config = useRuntimeConfig()
const mode = useColorMode({ disableTransition: false })

const position = {
  lat: 36.720937,
  lng: 3.047607,
}

const showMap = ref(false)

async function loadMap() {
  showMap.value = true
  await nextTick()
  document.getElementById('map')?.focus()
}

const mapRef = ref<InstanceType<typeof GoogleMap> | null>(null)

function zoom() {
  const gmap = mapRef.value

  if (gmap?.ready) {
    gmap.map?.setZoom(16)
    gmap.map?.setCenter(position)
  }
}
</script>

<template>
  <section class="container container-flush-top" aria-labelledby="map-title">
    <ClientOnly v-if="showMap">
      <h2 id="map-title" class="visually-hidden">
        {{ t('headings.mapLocation') }}
      </h2>
      <GoogleMap
        id="map"
        ref="mapRef"
        :key="mode"
        tabindex="-1"
        dir="auto"
        :api-key="config.public.gmapsKey"
        :map-id="config.public.gmapsId"
        :color-scheme="mode === 'dark' ? 'DARK' : 'LIGHT'"
        :center="position"
        :zoom="14"
        :street-view-control="false"
        background-color="var(--surface-color)"
      >
        <CustomMarker :options="{ position }" @click="zoom">
          <AppLogo />
        </CustomMarker>
      </GoogleMap>
    </ClientOnly>
    <div v-else id="map" class="map-consent">
      <IconExperience />
      <h2 id="map-title" class="h3">
        {{ consent.headline }}
      </h2>
      <p>
        {{ consent.text }}
      </p>
      <button type="button" class="btn" @click="loadMap">
        {{ consent.cta }}
        <IconNext />
      </button>
    </div>
  </section>
</template>
