<script setup lang="ts">
const { t, tm } = useI18n()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()
const { menuOpen, closeMenu, toggleMenu } = useMenu()
const mode = useColorMode({ disableTransition: false })
const { langNext, isLangNext, langTooltip } = useTooltip()

const skipLinks = computed(() => Object.keys(tm('actions.skipLink')))
const menu = computed(() => Object.keys(tm('navigation.menu')))
</script>

<template>
  <header id="header">
    <NuxtLinkLocale v-for="path in skipLinks" :key="path" :to="`${$route.path}#${path}`" class="btn skip-link">
      {{ t(`actions.skipLink.${path}`) }}
    </NuxtLinkLocale>

    <NuxtLinkLocale to="/" class="logo" :aria-label="t('site.name')">
      <AppLogo />
    </NuxtLinkLocale>

    <nav id="main-navigation" class="nav" :style="{ '--item-total': menu.length }">
      <ul class="menu">
        <li v-for="(path, index) in menu" :key="path">
          <NuxtLinkLocale :to="path" active-class="active" :class="{ active: $route.path.startsWith(localePath(path)) }" :style="{ '--item-number': index }" @click="closeMenu()">
            {{ t(`navigation.menu.${path}`) }}
          </NuxtLinkLocale>
        </li>
      </ul>
    </nav>

    <div class="switchers">
      <NuxtLink
        :to="switchLocalePath(langNext[0])"
        class="toggle-lang"
        :aria-label="t('ariaLabels.langSwitch')"
        @click="langTooltip"
      >
        <IconLangSwitch />
        <span class="tooltip-lang" :class="{ active: isLangNext }">
          {{ langNext[1] }}
        </span>
      </NuxtLink>

      <ClientOnly>
        <button
          class="toggle-theme"
          type="button"
          role="switch"
          :aria-checked="mode === 'dark'"
          :aria-label="mode === 'dark' ? t('ariaLabels.theme.light') : t('ariaLabels.theme.dark')"
          aria-live="polite"
          @click="mode = mode === 'dark' ? 'light' : 'dark'"
        >
          <Transition name="toggle-theme" mode="out-in">
            <IconDarkMode v-if="mode === 'dark'" />
            <IconLightMode v-else />
          </Transition>
        </button>
      </ClientOnly>

      <button
        class="toggle-menu"
        type="button"
        :aria-expanded="menuOpen"
        :aria-label="t(`ariaLabels.menu.${menuOpen ? 'close' : 'open'}`)"
        aria-controls="main-navigation"
        aria-live="polite"
        @click="toggleMenu"
      >
        <span class="top" />
        <span class="middle" />
        <span class="bottom" />
      </button>
    </div>
  </header>
</template>
