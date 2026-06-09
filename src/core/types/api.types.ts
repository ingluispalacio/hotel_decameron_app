export interface Hotel {
  id: string
  name: string
  address: string
  city_name: string
  nit: string
  max_rooms: number
}
export interface RoomType {
  id: string
  name: string
}

export interface Accommodation {
  id: string
  name: string
}
export interface HotelConfiguration {
  id?: string
  room_type: string      // Ej: "Estándar", "Junior", "Suite"
  accommodation: string  // Ej: "Sencilla", "Doble", "Triple"
  quantity: number
}
export interface HotelConfigurationData {
  hotel_id   : string
  room_type_id: string      
  accommodation_id: string  
  quantity: number
}

export interface ProfileUpdateData {
  first_name?: string;
  last_name?: string;
  email?: string;
  address?: string;
}

export interface PasswordChangeData {
  current_password: string;
  new_password: string;
  new_password_confirmation: string;
}

export interface HotelConfigurationResponse {
  id: string
  hotel_name: string
  max_rooms: number
  configurations: HotelConfiguration[]
}

export interface HotelFormData {
  name: string
  address: string
  city_id: string        
  nit: string            
  max_rooms: number
}


export type RoleType = 'ADMIN' | 'CLIENT'

export interface AuthUser {
  id: string
  first_name: string
  last_name: string
  email: string
  address: string
  role_title: RoleType
  status: string
  created_at: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  message: string
  user: AuthUser
  token: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  current_page: number
  per_page: number
}

export interface User {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  address: string;
  role_id: string;
  role_title?: string;      // Opcional: si el backend lo incluye (ADMIN, CLIENT, etc.)
  status: 'active' | 'inactive';
  created_at?: string;
  updated_at?: string;
}
