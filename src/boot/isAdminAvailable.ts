import {defineBoot} from "#q-app"
import {Http} from "@/services/http/Http";

export default defineBoot(async ({ router }) => {
  const http = new Http()

  const request = await http.get<boolean>('/api/admin/is-available')

  if (request.success && !request.data)
    await router.push('/create/admin')
})
