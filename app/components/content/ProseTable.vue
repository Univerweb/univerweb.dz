<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <div class="table-wrapper" tabindex="0" role="group" :aria-label="t('ariaLabels.table')">
    <table>
      <slot />
    </table>
  </div>
</template>
