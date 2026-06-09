import { useNavigate } from 'react-router-dom';
import { ShieldAlert, Home, ArrowLeft } from 'lucide-react';
import { Button } from '@/shared/components/ui/Button';
import { Card } from '@/shared/components/ui/Card';

export function UnauthorizedPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card className="max-w-md w-full text-center p-8 space-y-6">
        <div className="flex justify-center">
          <div className="p-3 bg-red-100 rounded-full text-red-600">
            <ShieldAlert className="w-12 h-12" />
          </div>
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Acceso no autorizado</h1>
        <p className="text-gray-600">
          No tienes permisos para acceder a esta página. Por favor, contacta al administrador si crees que esto es un error.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button variant="outline" onClick={() => navigate(-1)} className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Volver atrás
          </Button>
          <Button onClick={() => navigate('/')} className="gap-2">
            <Home className="w-4 h-4" />
            Ir al inicio
          </Button>
        </div>
      </Card>
    </div>
  );
}