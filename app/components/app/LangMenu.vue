<script setup lang="ts">
const { locale, t } = useI18n()
const route = useRoute()
const error = useError()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()

const languages = [
  { code: 'fr', name: 'Français', dir: 'ltr' },
  { code: 'en', name: 'English', dir: 'ltr' },
  { code: 'ar', name: 'العربية', dir: 'rtl' },
] as const

const open = ref(false)
const root = useTemplateRef<HTMLElement>('root')
const toggle = useTemplateRef<HTMLButtonElement>('toggle')

function close() {
  open.value = false
}

function handleEscape() {
  if (!open.value) return
  close()
  toggle.value?.focus()
}

function handleFocusOut(event: FocusEvent) {
  if (event.relatedTarget && !root.value?.contains(event.relatedTarget as Node)) close()
}

onClickOutside(root, close)
watch(() => route.fullPath, close)
</script>

<template>
  <div ref="root" class="lang" @keydown.esc="handleEscape" @focusout="handleFocusOut">
    <button
      ref="toggle"
      class="toggle-lang"
      type="button"
      :aria-expanded="open"
      :aria-label="t('ariaLabels.language')"
      aria-controls="lang-menu"
      @click="open = !open"
    >
      <IconLangSwitch />
    </button>

    <ul id="lang-menu" class="lang-menu" :class="{ open }">
      <li v-for="{ code, name, dir } in languages" :key="code">
        <NuxtLink
          :to="switchLocalePath(code).split('#')[0] || localePath('/', code)"
          :external="!!error"
          :lang="code"
          :hreflang="code"
          :dir
          :aria-current="code === locale ? 'true' : undefined"
          :class="{ active: code === locale }"
          @click="close"
        >
          {{ name }}
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>
