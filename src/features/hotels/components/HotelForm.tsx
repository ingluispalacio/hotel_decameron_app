import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import type { HotelFormData } from '@/core/types/api.types'
import { Button } from '@/shared/components/ui/Button'
import { FormSkeleton } from '@/shared/components/ui/skeletons/FormSkeleton'
import { useCities } from '../hooks/useCities'
import { useNavigate } from 'react-router-dom'
import { AlertCircle, Plus } from 'lucide-react'

interface Props {
  initialValues?: HotelFormData
  onSubmit: (values: HotelFormData) => void
  submitLabel: string
}

const defaultState: HotelFormData = {
  name: '',
  address: '',
  city_id: '',
  nit: '',
  max_rooms: 1,
}

export function HotelForm({ initialValues = defaultState, onSubmit, submitLabel }: Props) {
  const [values, setValues] = useState<HotelFormData>(initialValues)
  const { citiesQuery } = useCities()
  const navigate = useNavigate()

  const cities = citiesQuery.data ?? []
  const isLoading = citiesQuery.isLoading
  const isError = citiesQuery.isError
  const hasNoCities = !isLoading && !isError && cities.length === 0

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = event.target
    setValues((current) => ({
      ...current,
      [name]: name === 'max_rooms' ? Number(value) : value,
    }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit(values)
  }

  // Mostrar skeleton mientras carga
  if (isLoading) {
    return <FormSkeleton />
  }

  // Si hay error o no hay ciudades, mostrar mensaje y acción
  if (isError || hasNoCities) {
    return (
      <div className="p-4 text-center border border-yellow-200 bg-yellow-50 rounded-lg">
        <AlertCircle className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
        <p className="text-yellow-800 font-medium">
          {isError ? 'Error al cargar ciudades' : 'No hay ciudades registradas'}
        </p>
        <p className="text-sm text-yellow-700 mt-1">
          {isError
            ? 'No se pudieron cargar las ciudades. Intente de nuevo más tarde.'
            : 'Es necesario crear al menos una ciudad antes de registrar un hotel.'}
        </p>
        <Button
          variant="outline"
          className="mt-3 border-yellow-400 text-yellow-800 hover:bg-yellow-100"
          onClick={() => navigate('/cities/new')}
        >
          <Plus className="w-4 h-4 mr-1" />
          Crear ciudad
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 p-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nombre del hotel *
          </label>
          <input
            type="text"
            name="name"
            value={values.name}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            NIT *
          </label>
          <input
            type="text"
            name="nit"
            value={values.nit}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Ciudad *
          </label>
          <select
            name="city_id"
            value={values.city_id}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="">Seleccione una ciudad</option>
            {cities.map((city) => (
              <option key={city.id} value={city.id}>
                {city.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Dirección *
          </label>
          <input
            type="text"
            name="address"
            value={values.address}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Máximo de habitaciones *
          </label>
          <input
            type="number"
            name="max_rooms"
            value={values.max_rooms}
            onChange={handleChange}
            required
            min="1"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="flex justify-end p-4">
        <Button type="submit" variant="primary" size="md">
          {submitLabel}
        </Button>
      </div>
    </form>
  )
}