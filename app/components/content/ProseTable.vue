<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <div class="table-wrapper" tabindex="0" role="region" :aria-label="t('ariaLabels.table')">
    <table>
      <slot />
    </table>
  </div>
</template>
