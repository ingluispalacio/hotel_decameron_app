import api from '@/core/config/axios'
import type { RoomType } from '@/core/types/api.types'

export async function fetchRoomTypes(): Promise<RoomType[]> {
  const response = await api.get('/room-types') 
  return response.data
}