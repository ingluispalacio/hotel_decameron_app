import type { AuthUser } from "../types/api.types"

const TOKEN_KEY = 'token'
const USER_KEY = 'user'

export const setAuthStorage = ({
  token,
  user,
}: {
  token: string
  user: AuthUser
}) => {
  localStorage.setItem(TOKEN_KEY, token)
  localStorage.setItem(USER_KEY, JSON.stringify(user))
}

export const getToken = () => {
  return localStorage.getItem(TOKEN_KEY)
}

export const getUser = (): AuthUser | null => {
  try {
    const user = localStorage.getItem(USER_KEY)
    if (!user) return null

    return JSON.parse(user)
  } catch {
    return null
  }
}

export const logout = () => {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}