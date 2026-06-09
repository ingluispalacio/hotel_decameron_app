import { useState } from 'react';
import { toast } from 'sonner';
import type { HotelConfigurationData } from '@/core/types/api.types';
import { Button } from '@/shared/components/ui/Button';
import { useRoomTypes } from '../hooks/useRoomTypes';
import { useAccommodations } from '../hooks/useAccommodations';

interface Props {
  maxQuantity: number;
  onSubmit: (data: Omit<HotelConfigurationData, 'hotel_id'>) => void;
  isSubmitting?: boolean;
}

export function HotelConfigurationForm({ maxQuantity, onSubmit, isSubmitting }: Props) {
  const { data: roomTypes, isLoading: loadingRoomTypes, error: roomTypesError } = useRoomTypes();
  const { data: accommodations, isLoading: loadingAccommodations, error: accommodationsError } = useAccommodations();

  const [roomTypeId, setRoomTypeId] = useState('');
  const [accommodationId, setAccommodationId] = useState('');
  const [quantity, setQuantity] = useState(1);

  const isLoading = loadingRoomTypes || loadingAccommodations;
  const hasError = roomTypesError || accommodationsError;
  const isDataReady = !isLoading && !hasError && roomTypes && accommodations && roomTypes.length > 0 && accommodations.length > 0;

  // No mostrar el formulario si no están todos los datos
  if (isLoading) {
    return (
      <div className="animate-pulse space-y-4">
        <div className="h-10 bg-gray-200 rounded"></div>
        <div className="h-10 bg-gray-200 rounded"></div>
        <div className="h-10 bg-gray-200 rounded"></div>
      </div>
    );
  }

  if (hasError || !isDataReady) {
    return (
      <div className="text-center text-red-500 p-4">
        No se pudieron cargar los datos necesarios. Contacta al administrador.
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quantity > maxQuantity) {
      toast.error(`No puedes asignar más de ${maxQuantity} habitaciones. Capacidad restante: ${maxQuantity}`); 
      return;
    }

    onSubmit({
      room_type_id: roomTypeId,
      accommodation_id: accommodationId,
      quantity,
    });
    // Resetear campos
    setRoomTypeId('');
    setAccommodationId('');
    setQuantity(1);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Tipo de habitación *
          </label>
          <select
            value={roomTypeId}
            onChange={(e) => setRoomTypeId(e.target.value)}
            required
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
          >
            <option value="">Seleccione</option>
            {roomTypes.map((type) => (
              <option key={type.id} value={type.id}>
                {type.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Acomodación *
          </label>
          <select
            value={accommodationId}
            onChange={(e) => setAccommodationId(e.target.value)}
            required
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500"
          >
            <option value="">Seleccione</option>
            {accommodations.map((acc) => (
              <option key={acc.id} value={acc.id}>
                {acc.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Cantidad (máx. {maxQuantity}) *
          </label>
          <input
            type="number"
            min={1}
            max={maxQuantity}
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            required
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500"
          />
        </div>
      </div>
      <div className="flex justify-end">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Asignando...' : 'Asignar'}
        </Button>
      </div>
    </form>
  );
}