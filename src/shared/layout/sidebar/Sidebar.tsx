import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/core/auth/useAuth';
import { X } from 'lucide-react'; // Icono cerrar (opcional)

interface SidebarProps {
  onClose?: () => void;
}

export function Sidebar({ onClose }: SidebarProps) {
  const { user } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <aside className="h-full w-full bg-blue-900 text-white flex flex-col p-4">
      {/* Header del sidebar con logo y botón cerrar (solo mobile) */}
      <div className="flex items-center justify-between mb-6">
        <img src="/logo-decameron.png" alt="logo" className="h-8 w-auto" />
        {/* Botón cerrar solo visible en mobile */}
        <button
          onClick={onClose}
          className="md:hidden text-white hover:text-gray-300"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2">
        <Link
          to="/welcome"
          onClick={onClose} // Cierra sidebar al navegar (mobile)
          className={`p-2 rounded ${
            isActive('/welcome') ? 'bg-blue-700' : 'hover:bg-blue-800'
          }`}
        >
          Inicio
        </Link>

        {user?.role_title === 'ADMIN' && (
          <Link
            to="/hotels"
            onClick={onClose}
            className={`p-2 rounded ${
              isActive('/hotels') ? 'bg-blue-700' : 'hover:bg-blue-800'
            }`}
          >
            Hoteles
          </Link>
        )}

        {user?.role_title === 'CLIENT' && (
          <Link
            to="/my-reservations"
            onClick={onClose}
            className={`p-2 rounded ${
              isActive('/my-reservations') ? 'bg-blue-700' : 'hover:bg-blue-800'
            }`}
          >
            Mis reservas
          </Link>
        )}
      </nav>
    </aside>
  );
}