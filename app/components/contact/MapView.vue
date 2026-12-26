<script setup lang="ts">
import { GoogleMap, CustomMarker } from 'vue3-google-map'

const emit = defineEmits<{ fail: [] }>()

const { t } = useI18n()
const config = useRuntimeConfig()
const mode = useColorMode({ disableTransition: false })

const mapRef = ref<InstanceType<typeof GoogleMap> | null>(null)

function zoom() {
  const gmap = mapRef.value

  if (gmap?.ready) {
    gmap.map?.setZoom(16)
    gmap.map?.setCenter(officePosition)
  }
}

useEventListener(window, 'error', ({ target }) => {
  if (!mapRef.value?.ready && target instanceof HTMLScriptElement && target.src.startsWith('https://maps.googleapis.com/')) {
    emit('fail')
  }
}, { capture: true })

onMounted(() => {
  document.getElementById('map')?.focus()
})
</script>

<template>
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
    :center="officePosition"
    :zoom="14"
    :street-view-control="false"
    background-color="var(--surface-color)"
  >
    <CustomMarker :options="{ position: officePosition }" @click="zoom">
      <AppLogo />
    </CustomMarker>
  </GoogleMap>
</template>
