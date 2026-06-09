import api from '@/core/config/axios';

export interface City {
  id: string
  name: string
}

export async function fetchCities(): Promise<City[]> {
  const response = await api.get<City[]>('/cities')
  return response.data;
}