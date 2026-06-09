import { Building2, MapPin, Hash, DoorOpen, Eye, Trash2 } from 'lucide-react'
import { Button } from '@/shared/components/ui/Button'
import type { Hotel } from '@/core/types/api.types'

interface Props {
  hotel: Hotel
  onDelete?: (id: string) => void
  onViewDetails?: (id: string) => void
  isAdmin?: boolean
}

export function HotelCard({ hotel, onDelete, onViewDetails, isAdmin }: Props) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow p-5 space-y-3">
      {/* Cabecera: nombre e ícono */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <Building2 className="w-5 h-5 text-blue-600" />
          <h3 className="font-semibold text-gray-900 text-lg">{hotel.name}</h3>
        </div>

        {/* Acciones (solo si es admin o si hay onViewDetails) */}
        <div className="flex gap-1">
          {onViewDetails && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onViewDetails(hotel.id)}
              className="text-blue-500 hover:text-blue-700 hover:bg-blue-50"
              title="Ver detalles"
            >
              <Eye className="w-4 h-4" />
            </Button>
          )}
          {isAdmin && onDelete && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(hotel.id)}
              className="text-red-500 hover:text-red-700 hover:bg-red-50"
              title="Eliminar hotel"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Información del hotel */}
      <div className="space-y-1 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-gray-400" />
          <span>{hotel.address}, {hotel.city_name}</span>
        </div>
        <div className="flex items-center gap-2">
          <Hash className="w-4 h-4 text-gray-400" />
          <span>NIT: {hotel.nit}</span>
        </div>
        <div className="flex items-center gap-2">
          <DoorOpen className="w-4 h-4 text-gray-400" />
          <span>Máx. habitaciones: {hotel.max_rooms}</span>
        </div>
      </div>
    </div>
  )
}