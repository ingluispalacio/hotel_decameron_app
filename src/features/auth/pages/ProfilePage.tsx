import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card } from '@/shared/components/ui/Card';
import { Button } from '@/shared/components/ui/Button';
import { useProfile } from '../hooks/useProfile';
import type { ProfileUpdateData, PasswordChangeData } from '@/core/types/api.types';
import { User, KeyRound, Loader2 } from 'lucide-react';

// Esquema con todos los campos opcionales pero con validaciones si están presentes
const profileSchema = z.object({
  first_name: z.string().min(1, 'El nombre es requerido').optional(),
  last_name: z.string().min(1, 'El apellido es requerido').optional(),
  email: z.string().email('Email inválido').optional(),
  address: z.string().optional(),
});

const passwordSchema = z.object({
  current_password: z.string().min(1, 'Contraseña actual requerida'),
  new_password: z.string().min(6, 'La nueva contraseña debe tener al menos 6 caracteres'),
  new_password_confirmation: z.string(),
}).refine((data) => data.new_password === data.new_password_confirmation, {
  message: 'Las contraseñas no coinciden',
  path: ['new_password_confirmation'],
});

export default function ProfilePage() {
  const { profileQuery, updateMutation, passwordMutation } = useProfile();
  const [activeTab, setActiveTab] = useState<'profile' | 'password'>('profile');

  const {
    register: registerProfile,
    handleSubmit: handleSubmitProfile,
    formState: { errors: profileErrors },
    reset: resetProfile,
  } = useForm<ProfileUpdateData>({
    resolver: zodResolver(profileSchema),
  });

  const {
    register: registerPassword,
    handleSubmit: handleSubmitPassword,
    formState: { errors: passwordErrors },
    reset: resetPassword,
  } = useForm<PasswordChangeData>({
    resolver: zodResolver(passwordSchema),
  });

  // Cargar los datos del usuario en el formulario cuando estén disponibles
  useEffect(() => {
    if (profileQuery.data) {
      resetProfile({
        first_name: profileQuery.data.first_name,
        last_name: profileQuery.data.last_name,
        email: profileQuery.data.email,
        address: profileQuery.data.address,
      });
    }
  }, [profileQuery.data, resetProfile]);

  if (profileQuery.isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
      </div>
    );
  }

  if (profileQuery.error) {
    return <div className="text-red-500 text-center">Error al cargar el perfil</div>;
  }

  const onUpdateProfile = (data: ProfileUpdateData) => {
    updateMutation.mutate(data);
  };

  const onChangePassword = (data: PasswordChangeData) => {
    passwordMutation.mutate(data);
    resetPassword();
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Mi perfil</h1>
        <p className="text-sm text-gray-500">Gestiona tu información personal y contraseña</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-gray-200">
        <button
          onClick={() => setActiveTab('profile')}
          className={`px-4 py-2 font-medium text-sm rounded-t-lg transition-colors ${
            activeTab === 'profile'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <User className="w-4 h-4 inline mr-2" />
          Datos personales
        </button>
        <button
          onClick={() => setActiveTab('password')}
          className={`px-4 py-2 font-medium text-sm rounded-t-lg transition-colors ${
            activeTab === 'password'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <KeyRound className="w-4 h-4 inline mr-2" />
          Cambiar contraseña
        </button>
      </div>

      {/* Formulario de perfil */}
      {activeTab === 'profile' && (
        <Card className="p-6">
          <form onSubmit={handleSubmitProfile(onUpdateProfile)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
                <input
                  {...registerProfile('first_name')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {profileErrors.first_name && (
                  <p className="text-red-500 text-xs mt-1">{profileErrors.first_name.message}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Apellido</label>
                <input
                  {...registerProfile('last_name')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {profileErrors.last_name && (
                  <p className="text-red-500 text-xs mt-1">{profileErrors.last_name.message}</p>
                )}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                {...registerProfile('email')}
                type="email"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {profileErrors.email && <p className="text-red-500 text-xs mt-1">{profileErrors.email.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Dirección</label>
              <input
                {...registerProfile('address')}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex justify-end">
              <Button type="submit" disabled={updateMutation.isPending}>
                {updateMutation.isPending && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
                Guardar cambios
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Formulario de cambio de contraseña */}
      {activeTab === 'password' && (
        <Card className="p-6">
          <form onSubmit={handleSubmitPassword(onChangePassword)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña actual</label>
              <input
                {...registerPassword('current_password')}
                type="password"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {passwordErrors.current_password && (
                <p className="text-red-500 text-xs mt-1">{passwordErrors.current_password.message}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nueva contraseña</label>
              <input
                {...registerPassword('new_password')}
                type="password"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {passwordErrors.new_password && (
                <p className="text-red-500 text-xs mt-1">{passwordErrors.new_password.message}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirmar nueva contraseña</label>
              <input
                {...registerPassword('new_password_confirmation')}
                type="password"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {passwordErrors.new_password_confirmation && (
                <p className="text-red-500 text-xs mt-1">{passwordErrors.new_password_confirmation.message}</p>
              )}
            </div>
            <div className="flex justify-end">
              <Button type="submit" disabled={passwordMutation.isPending}>
                {passwordMutation.isPending && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
                Cambiar contraseña
              </Button>
            </div>
          </form>
        </Card>
      )}
    </div>
  );
}