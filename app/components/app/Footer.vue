<script setup lang="ts">
const { t, locale } = useI18n()
const config = useRuntimeConfig()
const year = ref(new Date().getFullYear())

onMounted(() => {
  year.value = new Date().getFullYear()
})

const { data: contact } = await useAsyncData(
  () => `footer-${locale.value}`,
  () => queryCollection(`contact_${locale.value}`)
    .select('footer', 'address', 'platforms')
    .first(),
  { watch: [locale] },
)
</script>

<template>
  <footer v-if="contact" id="footer">
    <div>
      <address class="address" :title="t('footer.address')">
        <strong>{{ t('site.name') }}</strong><br>
        {{ contact.address.streetAddress }}<br>
        <span dir="ltr">{{ contact.address.postalCode }}</span> {{ contact.address.addressLocality }}<br>
        <a
          :href="officeDirectionsUrl"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="t('ariaLabels.directions')"
        >
          {{ t('actions.directions') }}
        </a>
      </address>

      <p>
        <a :href="`tel:${config.public.baseMobile.replace(/\s/g, '')}`" :aria-label="`${t('ariaLabels.mobile')} ${config.public.baseMobile}`" class="mobile">
          <IconMobile />
          <span dir="ltr">{{ config.public.baseMobile }}</span>
        </a>
      </p>
    </div>

    <div>
      <p class="lead">
        {{ contact.footer.lead }}
      </p>

      <a :href="`mailto:${config.public.baseEmail}`" :aria-label="`${t('ariaLabels.email')} ${config.public.baseEmail}`" class="link outfit" dir="ltr">
        {{ config.public.baseEmail }}
      </a>
    </div>

    <ul class="socials">
      <li v-for="(platform, index) in contact.platforms" :key="index">
        <a :href="platform.url" :aria-label="`${t('ariaLabels.joinUs')} ${platform.name}`">
          <component :is="platform.icon" />
        </a>
      </li>
    </ul>

    <div class="copy">
      <p>
        {{ t('footer.copy', { year }) }}
      </p>

      <ul>
        <li>
          <NuxtLinkLocale to="/mentions-legales">
            {{ t('footer.legal') }}
          </NuxtLinkLocale>
        </li>
        <li>
          <NuxtLinkLocale to="/politique-de-confidentialite">
            {{ t('footer.privacy') }}
          </NuxtLinkLocale>
        </li>
      </ul>
    </div>
  </footer>
</template>
