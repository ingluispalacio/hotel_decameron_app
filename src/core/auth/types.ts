import type { AuthUser, LoginRequest, LoginResponse } from '../types/api.types'

export type AuthContextValue = {
  user: AuthUser | null
  isAuthenticated: boolean
  loading: boolean
  login: (payload: LoginRequest) => Promise<LoginResponse>
  logout: () => void
}
