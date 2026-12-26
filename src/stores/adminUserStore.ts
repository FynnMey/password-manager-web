import { defineStore } from 'pinia'
import { AdminUser } from '@/types/AdminUser'
import { AdminUserStore, UserFilterType } from '@/types/store/AdminUserStore'

const isPremiumActive = (user: AdminUser): boolean => {
  if (!user.premiumUntil) return false
  const premiumDate = new Date(user.premiumUntil)
  return !isNaN(premiumDate.getTime()) && premiumDate.getTime() > Date.now()
}

export const useAdminUserStore = defineStore('adminUserStore', {
  state: (): AdminUserStore => ({
    users: [],
    selectedUserId: null,
    userPendingDisableId: null,
    searchQuery: '',
    activeFilter: 'all',
    isLoading: false,
    disablingUserId: null,
    errorMessage: '',
  }),

  getters: {
    selectedUser: (state): AdminUser | null => {
      if (!state.selectedUserId) return null
      return state.users.find(user => user.id === state.selectedUserId) ?? null
    },

    userPendingDisable: (state): AdminUser | null => {
      if (!state.userPendingDisableId) return null
      return state.users.find(user => user.id === state.userPendingDisableId) ?? null
    },

    stats: (state) => {
      const total = state.users.length
      const disabled = state.users.filter(user => user.isDisabled).length
      const active = total - disabled
      const admins = state.users.filter(user => user.isAdmin).length
      const premium = state.users.filter(user => isPremiumActive(user)).length

      return {
        total,
        active,
        disabled,
        admins,
        premium,
      }
    },

    filteredUsers: (state): AdminUser[] => {
      const query = state.searchQuery.trim().toLowerCase()

      return state.users.filter((user) => {
        if (state.activeFilter === 'active' && user.isDisabled) return false
        if (state.activeFilter === 'disabled' && !user.isDisabled) return false
        if (state.activeFilter === 'admin' && !user.isAdmin) return false
        if (state.activeFilter === 'premium' && !isPremiumActive(user)) return false

        if (!query) return true

        const searchableText = [
          user.id,
          user.name,
          user.lastName,
          `${user.name} ${user.lastName}`,
          user.email,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()

        return searchableText.includes(query)
      })
    },
  },

  actions: {
    setUsers(users: AdminUser[]) {
      this.users = users
    },

    markUserAsDisabled(id: string) {
      const targetUser = this.users.find(user => user.id === id)
      if (targetUser) {
        targetUser.isDisabled = true
      }
    },

    selectUser(id: string | null) {
      this.selectedUserId = id
    },

    requestDisableUser(id: string | null) {
      this.userPendingDisableId = id
    },

    setFilter(filter: UserFilterType) {
      this.activeFilter = filter
    },

    setLoading(loading: boolean) {
      this.isLoading = loading
    },

    setDisablingUserId(id: string | null) {
      this.disablingUserId = id
    },

    setErrorMessage(message: string) {
      this.errorMessage = message
    },

    hasActivePremium(user: AdminUser): boolean {
      return isPremiumActive(user)
    },

    getFullName(user: AdminUser): string {
      const parts = [user.name, user.lastName].filter(Boolean)
      return parts.length > 0 ? parts.join(' ') : 'Unbekannter Benutzer'
    },

    getUserInitials(user: AdminUser): string {
      const first = user.name?.trim().charAt(0) ?? ''
      const last = user.lastName?.trim().charAt(0) ?? ''
      const initials = `${first}${last}`.toUpperCase()
      if (initials) return initials
      return user.email?.trim().charAt(0).toUpperCase() || '?'
    },
  },
})
