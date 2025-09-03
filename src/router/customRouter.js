import { defineRouter } from '#q-app/wrappers'
import {
  createRouter,
  createMemoryHistory,
  createWebHistory,
  createWebHashHistory,
} from 'vue-router'
import { nextTick } from 'vue'
import routes from 'src/router/routes'
import { setLocale } from 'src/store/locale' // Import locale and setLocale

export default defineRouter(function (/* { store, ssrContext } */) {
  const createHistory = process.env.SERVER
    ? createMemoryHistory
    : process.env.VUE_ROUTER_MODE === 'history'
      ? createWebHistory
      : createWebHashHistory

  const Router = createRouter({
    scrollBehavior: () => ({ left: 0, top: 0 }),
    routes,
    history: createHistory(),
  })

  function updateMetaTag(name, content) {
    let metaTag = document.querySelector(`meta[name="${name}"]`)
    if (!metaTag) {
      metaTag = document.createElement('meta')
      metaTag.setAttribute('name', name)
      document.head.appendChild(metaTag)
    }
    metaTag.setAttribute('content', content)
  }

  Router.beforeEach(async (to, from, next) => {
    const newLocale = to.path.endsWith('/en') ? 'en-US' : 'de-DE'
    setLocale(newLocale)

    // Dynamically import i18n instance
    const { i18n } = await import('src/boot/i18n')
    i18n.global.locale.value = newLocale // Update i18n locale

    nextTick(() => {
      if (to.meta.title) {
        document.title = to.meta.title
      }

      if (to.meta.description) {
        updateMetaTag('description', to.meta.description)
      }
      if (to.meta.keywords) {
        updateMetaTag('keywords', to.meta.keywords)
      }
    })

    next()
  })

  // Set the initial locale based on the URL
  const initialPath = window.location.pathname
  const initialLocale = initialPath.endsWith('/en') ? 'en-US' : 'de-DE'
  setLocale(initialLocale)

  // Dynamically import i18n instance for initial locale setting
  import('src/boot/i18n').then(({ i18n }) => {
    i18n.global.locale.value = initialLocale // Set initial i18n locale
  })

  return Router
})
