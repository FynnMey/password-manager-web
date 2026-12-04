import {defineBoot} from "#q-app";
import {watch} from "vue";
import {useCryptoStore} from "@/stores/cryptoStore";
import {useUserStore} from "@/stores/userStore";

export default defineBoot(({ router }) => {
  const cryptoStore = useCryptoStore()
  const user = useUserStore()

  const allowedUrls = [
    '/open/vault',
    '/create/masterpassword',
    '/login',
    '/logout'
  ]

  router.beforeEach((to) => {
    const isVaultOpen = cryptoStore.isVaultOpen

    if (!isVaultOpen && !allowedUrls.includes(to.path)) {
      if (!user.userHasMasterPassword)
        return { path: '/create/masterpassword' }
      return { path: '/open/vault' }
    }
  })

  watch(() => cryptoStore.isVaultOpen, async () => {
    if (!cryptoStore.isVaultOpen)
      await router.push('/open/vault')
  })
})
