<template>
  <SpeedInsights />
  <Analytics />
  <router-view />
</template>

<script setup>
import { Analytics } from '@vercel/analytics/vue'
import { SpeedInsights } from '@vercel/speed-insights/vue'
import { useMeta } from 'quasar'
import { useRoute } from 'vue-router'
import { watch, computed, onMounted, nextTick } from 'vue'

const route = useRoute()

const metaConfig = computed(() => {
  const meta = route.meta || {}

  return {
    title: meta.title || 'EcomonGMBH',
    meta: {
      description: {
        name: 'description',
        content: meta.description || 'Intelligente ESG- und Nachhaltigkeitslösungen',
      },
      keywords: {
        name: 'keywords',
        content: meta.keywords || 'ESG, Nachhaltigkeit, Lösungen',
      },
      ogTitle: {
        property: 'og:title',
        content: meta.title || 'EcomonGMBH',
      },
      ogDescription: {
        property: 'og:description',
        content: meta.description || 'Intelligente ESG- und Nachhaltigkeitslösungen',
      },
      ogUrl: {
        property: 'og:url',
        content: `https://easy4pro.at${route.fullPath}`,
      },
      ogImage: {
        property: 'og:image',
        content:
          'https://www.easy4pro.at/wp-content/uploads/2022/10/simple-logo-png-with-shadow-.png',
      },
      ogType: {
        property: 'og:type',
        content: 'website',
      },
      // Twitter Cards
      twitterCard: {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
      twitterTitle: {
        name: 'twitter:title',
        content: meta.title || 'EcomonGMBH',
      },
      twitterDescription: {
        name: 'twitter:description',
        content: meta.description || 'Intelligente ESG- und Nachhaltigkeitslösungen',
      },
      twitterImage: {
        name: 'twitter:image',
        content:
          'https://www.easy4pro.at/wp-content/uploads/2022/10/simple-logo-png-with-shadow-.png',
      },
    },
  }
})

useMeta(metaConfig)

onMounted(async () => {
  if (typeof window !== 'undefined') {
    await nextTick()

    const dispatchRenderEvent = () => {
      document.dispatchEvent(new Event('render-event'))
    }

    setTimeout(dispatchRenderEvent, 100)
    setTimeout(dispatchRenderEvent, 500)
    setTimeout(dispatchRenderEvent, 1000)
  }
})

watch(
  () => route.fullPath,
  async () => {
    if (typeof window !== 'undefined') {
      await nextTick()
      setTimeout(() => {
        document.dispatchEvent(new Event('render-event'))
      }, 100)
    }
  },
  { immediate: true },
)
</script>

<style></style>
