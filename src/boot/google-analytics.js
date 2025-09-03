import { boot } from 'quasar/wrappers'
import vueGtag from 'vue-gtag-next'

export default boot(({ app, router }) => {
  app.use(
    vueGtag,
    {
      property: { id: 'G-0VKW82PYT5' },
    },
    router,
  )
})
