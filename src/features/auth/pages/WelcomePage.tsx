import { Link } from 'react-router-dom'
import { Card } from '@/shared/components/ui/Card'
import { useAuth } from '@/core/auth/useAuth'

export function WelcomePage() {
  const { user } = useAuth()

  if (!user) {
    return <Card>Usuario no encontrado.</Card>
  }

  const isAdmin = user.role_title === 'ADMIN'

  return (
    <div className="pageContainer">
      <Card>
        <h1>Bienvenido {user.first_name}</h1>
        <p>
          Has iniciado sesión como <strong>{user.role_title}</strong>.
        </p>
        {isAdmin ? (
          <>
            <p>Como ADMIN puedes ver y administrar todos los hoteles y habitaciones.</p>
            <Link to="/hotels" className="button buttonPrimary">
              Ir a Hoteles
            </Link>
          </>
        ) : (
          <>
            <p>Como CLIENT puedes consultar los hoteles y sus habitaciones.</p>
            <Link to="/hotels" className="button buttonPrimary">
              Ver Hoteles
            </Link>
          </>
        )}
      </Card>
    </div>
  )
}

export default WelcomePage
