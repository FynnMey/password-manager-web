export interface AdminUser {
  id: string
  name: string
  lastName: string
  email: string
  premiumUntil: string | null
  isAdmin: boolean
  failedLoginAttempts: number
  isDisabled: boolean
  createdAt: string
  updatedAt: string
}
