import api from '@/core/config/axios';
import type { HotelConfigurationData, HotelConfigurationResponse } from '@/core/types/api.types';


// Obtener configuración completa del hotel
export async function fetchHotelConfiguration(id: string): Promise<HotelConfigurationResponse> {
  const response = await api.get(`/hotel-configurations/${id}`)
  return response.data
}

// Crear una nueva configuración de habitación para un hotel
export async function createHotelConfiguration(hotelId: string, data: Omit<HotelConfigurationData, 'hotel_id'>) {
  const payload = { hotel_id: hotelId, ...data }
  const response = await api.post('/hotel-configurations', payload)
  return response.data
}

// Eliminar una configuración
export async function deleteHotelConfiguration(configId: string) {
  const response = await api.delete(`/hotel-configurations/${configId}`)
  return response.data
}