import { useQuery } from '@tanstack/react-query'
import { fetchRoomTypes } from '../api/roomTypeApi'

export function useRoomTypes() {
  return useQuery({
    queryKey: ['room-types'],
    queryFn: fetchRoomTypes,
  })
}