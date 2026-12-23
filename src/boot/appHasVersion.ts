import { defineBoot } from '#q-app'
import { Platform } from 'quasar'
import { Http } from '@/services/http/Http'

export default defineBoot(async ({ app, router }) => {
  const http = new Http()

  const disableRouting = () => {
    router.beforeEach((to) => {
      return false
    })
  }

  const loadUpdatePage = async () => {
    app.use(router)
    await router.replace('/update')
    await router.isReady()
    app.mount('#q-app')
  }

  if (Platform.is.mobile) {
    try {
      const currentAppVersion = import.meta.env.QCLI_App_VERSION
      const result = await http.get<string>('/api/version')

      if (result.success && currentAppVersion !== result.data) {
        await loadUpdatePage()
        disableRouting()

        return new Promise(() => {})
      }
    } catch (error) {
      console.error('[appHasVersion] Versionsprüfung fehlgeschlagen:', error)
    }
  }
})
