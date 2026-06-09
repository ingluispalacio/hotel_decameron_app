import api from "@/core/config/axios";
import type {
  LoginRequest,
  LoginResponse,
  ProfileUpdateData,
  PasswordChangeData,
  User,
} from "@/core/types/api.types";

export async function login(payload: LoginRequest) {
  const response = await api.post<LoginResponse>("/auth/login", payload);
  return response.data;
}

export async function logout() {
  await api.post("/auth/logout");
}

// Obtener perfil (si no lo tenemos en el contexto, pero lo refrescamos)
export const fetchProfile = (): Promise<User> =>
  api.post("/auth/me").then((res) => res.data);

// Actualizar perfil
export const updateProfile = (data: ProfileUpdateData): Promise<User> =>
  api.put("/auth/me", data).then((res) => res.data);

// Cambiar contraseña
export const changePassword = (
  data: PasswordChangeData,
): Promise<{ message: string }> =>
  api.post("/auth/change-password", data).then((res) => res.data);
