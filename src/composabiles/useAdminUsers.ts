import { Http } from '@/services/http/Http'
import { AdminUser } from '@/types/AdminUser'
import { useAdminUserStore } from '@/stores/adminUserStore'
import { useNotificationAdapter } from '@/composabiles/adapter/notification/useNotificationAdapter'

export const useAdminUsers = () => {
  const http = new Http()
  const adminUserStore = useAdminUserStore()
  const { success, error } = useNotificationAdapter()

  const fetchUsers = async (): Promise<void> => {
    adminUserStore.setLoading(true)
    adminUserStore.setErrorMessage('')

    try {
      const response = await http.get<AdminUser[]>('/api/admin/get-all-user')
      if (response.success) {
        adminUserStore.setUsers(response.data ?? [])
      } else {
        adminUserStore.setErrorMessage(
          response.error || 'Benutzer konnten nicht geladen werden.'
        )
      }
    } catch {
      adminUserStore.setErrorMessage('Fehler beim Laden der Benutzer.')
    } finally {
      adminUserStore.setLoading(false)
    }
  }

  const disableAccount = async (id: string): Promise<boolean> => {
    adminUserStore.setDisablingUserId(id)

    try {
      const response = await http.post<boolean>('/api/admin/disable-account', { id })
      if (response.success) {
        adminUserStore.markUserAsDisabled(id)
        adminUserStore.requestDisableUser(null)
        success('Benutzerkonto wurde erfolgreich deaktiviert.')
        return true
      }

      error(response.error || 'Benutzerkonto konnte nicht deaktiviert werden.')
      return false
    } catch {
      error('Fehler beim Deaktivieren des Benutzerkontos.')
      return false
    } finally {
      adminUserStore.setDisablingUserId(null)
    }
  }

  return {
    fetchUsers,
    disableAccount,
  }
}
