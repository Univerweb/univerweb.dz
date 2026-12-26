<script setup lang="ts">
defineProps<{
  path: string
  title: string
}>()

const { t } = useI18n()
const { copy, copied } = useClipboard()
</script>

<template>
  <aside class="container container-narrow container-flush-top" aria-labelledby="share-title">
    <div class="share">
      <h2 id="share-title" class="label">
        {{ t('headings.shareArticle') }}
      </h2>

      <ul>
        <li>
          <button type="button" class="tooltip-clipboard" :aria-label="t('ariaLabels.copy')" @click="copy(path)">
            <Transition name="tooltip-clipboard-text">
              <span v-if="copied" class="tooltip-clipboard-text">
                {{ t('actions.copy') }}
              </span>
            </Transition>
            <IconShare />
            <span class="visually-hidden" aria-live="polite">
              {{ copied ? t('actions.copy') : '' }}
            </span>
          </button>
        </li>
        <li>
          <a :href="`https://x.com/intent/tweet?text=${encodeURIComponent(title)}%20${encodeURIComponent(path)}`" rel="noopener noreferrer" target="_blank" :aria-label="t('ariaLabels.x')">
            <IconX />
          </a>
        </li>
        <li>
          <a :href="`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(path)}`" rel="noopener noreferrer" target="_blank" :aria-label="t('ariaLabels.linkedIn')">
            <IconLinkedIn />
          </a>
        </li>
      </ul>
    </div>
  </aside>
</template>
