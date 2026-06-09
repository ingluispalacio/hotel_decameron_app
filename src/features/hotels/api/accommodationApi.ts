import api from '@/core/config/axios'
import type { Accommodation } from '@/core/types/api.types'

export async function fetchAccommodations(): Promise<Accommodation[]> {
  const response = await api.get('/accommodations') // ajusta la ruta
  return response.data
}