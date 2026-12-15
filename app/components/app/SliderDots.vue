<script setup lang="ts">
defineProps<{
  count: number
  active: number
}>()

const emit = defineEmits<{
  select: [index: number]
}>()

const { t } = useI18n()
</script>

<template>
  <div class="slider-dots">
    <button
      v-for="index in count"
      :key="index"
      type="button"
      :aria-label="t('ariaLabels.slide', { index, count })"
      :aria-current="index - 1 === active"
      @click="emit('select', index - 1)"
    />
  </div>
</template>
