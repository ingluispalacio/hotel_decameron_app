import { useMemo, useState, type ReactNode } from "react"

import type {
  AuthUser,
  LoginRequest,
  LoginResponse,
} from "../types/api.types"

import {
  login as loginRequest,
  logout as logoutRequest,
} from "@/features/auth/api/authApi"

import {
  getUser,
  getToken,
  logout as clearAuth,
  setAuthStorage,
} from "./authService"

import { AuthContext } from "./context"
import type { AuthContextValue } from "./types"

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  /**
   * 🔐 Estado único de verdad: user
   */
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      return getUser()
    } catch {
      return null
    }
  })

  const [loading, setLoading] = useState(false)

  /**
   * ✅ derivado del estado (NO localStorage)
   */
  const isAuthenticated = useMemo(() => {
    return user !== null && Boolean(getToken())
  }, [user])

  /**
   * 🔐 LOGIN
   */
  const login = async (
    payload: LoginRequest
  ): Promise<LoginResponse> => {
    setLoading(true)

    try {
      const response = await loginRequest(payload)

      setAuthStorage({
        token: response.token,
        user: response.user,
      })

      setUser(response.user)

      return response
    } finally {
      setLoading(false)
    }
  }

  /**
   * 🚪 LOGOUT
   */
  const logout = async () => {
    try {
      await logoutRequest()
    } catch {
      // ignoramos error de backend logout
    } finally {
      clearAuth()
      setUser(null)
    }
  }

  /**
   * 📦 VALUE MEMOIZADO
   */
  const value: AuthContextValue = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated,
      login,
      logout,
    }),
    [user, loading, isAuthenticated]
  )

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}