import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchProfile, updateProfile, changePassword } from '../api/authApi';
import { toast } from 'sonner';


function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === 'string') return error;
  return 'Error desconocido';
}

export function useProfile() {
  const queryClient = useQueryClient();

  const profileQuery = useQuery({
    queryKey: ['profile'],
    queryFn: fetchProfile,
  });

  const updateMutation = useMutation({
    mutationFn: updateProfile,
    onSuccess: (data) => {
      queryClient.setQueryData(['profile'], data);
      toast.success('Perfil actualizado correctamente');
    },
    onError: (error: unknown) => {
      toast.error(getErrorMessage(error) || 'Error al actualizar el perfil');
    },
  });

  const passwordMutation = useMutation({
    mutationFn: changePassword,
    onSuccess: () => {
      toast.success('Contraseña cambiada correctamente');
    },
    onError: (error: unknown) => {
      toast.error(getErrorMessage(error) || 'Error al cambiar la contraseña');
    },
  });

  return { profileQuery, updateMutation, passwordMutation };
}