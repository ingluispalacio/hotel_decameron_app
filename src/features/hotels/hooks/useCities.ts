// hooks/useCities.ts
import { useQuery } from '@tanstack/react-query'
import { fetchCities } from '../api/citiesApi'

export function useCities() {
  const citiesQuery = useQuery({
    queryKey: ['cities'],
    queryFn: fetchCities,
  })

  return { citiesQuery }
}