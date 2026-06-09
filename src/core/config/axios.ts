import axios from 'axios'
import { getToken, logout } from '../auth/authService'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const originalRequest = error.config
    const status = error.response?.status

    // Verificar si es un error 401
    if (status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      // CONDICIÓN CLAVE: No redirigir si estamos en login o si la petición es a un endpoint público
      const isLoginPage = typeof window !== 'undefined' && window.location.pathname === '/login'
      const isPublicEndpoint = originalRequest.url?.includes('/login') || originalRequest.url?.includes('/register')

      if (!isLoginPage && !isPublicEndpoint) {
        // Limpiar datos de autenticación
        logout()
        
        // Redirigir al login
        window.location.href = '/login'
      }
    }

    const apiError = {
      status: status ?? 500,
      message: error.response?.data?.message ?? error.message ?? 'Unexpected error',
      errors: error.response?.data?.errors,
    }
    return Promise.reject(apiError)
  }
)

export default api