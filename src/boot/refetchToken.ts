import { defineBoot } from '#q-app'
import {useUserStore} from "@/stores/userStore"

export default defineBoot(async ({ router }) => {
  const user = useUserStore()
  if (user.id) {
    const refreshed = await user.refreshToken()
    console.log("refreshed: ", refreshed)
    if (!refreshed) {
      await user.resetAuth()
      await router.push('/login')
    }
  }
})
