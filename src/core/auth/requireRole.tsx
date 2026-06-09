import { Navigate } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'

interface RequireRoleProps {
  children: React.ReactNode
  roles: string[]
}

export function RequireRole({
  children,
  roles,
}: RequireRoleProps) {
  const { isAuthenticated, user } = useAuth()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (!user || !roles.includes(user.role_title)) {
    return <Navigate to="/unauthorized" replace />
  }

  return <>{children}</>
}