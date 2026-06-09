import { HotelCard } from './HotelCard'
import type { Hotel } from '@/core/types/api.types'

interface Props {
  hotels: Hotel[]
  onDelete?: (id: string) => void
  isAdmin?: boolean
  onViewDetails?: (id: string) => void
}

export function HotelsGridView({ hotels, onDelete, isAdmin, onViewDetails }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {hotels.map((hotel) => (
        <HotelCard
          key={hotel.id}
          hotel={hotel}
          onDelete={onDelete}
          isAdmin={isAdmin}
          onViewDetails={onViewDetails} 
        />
      ))}
    </div>
  )
}