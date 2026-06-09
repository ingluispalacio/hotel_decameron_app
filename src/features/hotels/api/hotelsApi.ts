import api from '@/core/config/axios'
import type { Hotel, HotelFormData, PaginatedResponse } from '@/core/types/api.types'

export async function fetchHotels(): Promise<PaginatedResponse<Hotel>> {
  const response = await api.get<PaginatedResponse<Hotel>>('/hotels')
  return response.data
}

export async function fetchHotel(id: number) {
  const response = await api.get<Hotel>(`/hotels/${id}`)
  return response.data
}

export async function createHotel(payload: HotelFormData) {
  const response = await api.post<Hotel>('/hotels', payload)
  return response.data
}

export async function updateHotel(id: number, payload: HotelFormData) {
  const response = await api.put<Hotel>(`/hotels/${id}`, payload)
  return response.data
}

export async function deleteHotel(id: string): Promise<void> {
  await api.delete(`/hotels/${id}`);
}

