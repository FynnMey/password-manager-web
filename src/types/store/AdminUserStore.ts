import { AdminUser } from '@/types/AdminUser'

export type UserFilterType = 'all' | 'active' | 'disabled' | 'admin' | 'premium'

export type AdminUserStore = {
  users: AdminUser[]
  selectedUserId: string | null
  userPendingDisableId: string | null
  searchQuery: string
  activeFilter: UserFilterType
  isLoading: boolean
  disablingUserId: string | null
  errorMessage: string
}
