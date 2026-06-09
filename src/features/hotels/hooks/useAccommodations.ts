import { useQuery } from '@tanstack/react-query'
import { fetchAccommodations } from '../api/accommodationApi'

export function useAccommodations() {
  return useQuery({
    queryKey: ['accommodations'],
    queryFn: fetchAccommodations,
  })
}