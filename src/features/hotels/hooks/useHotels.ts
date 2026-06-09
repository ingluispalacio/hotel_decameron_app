import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createHotel,
  deleteHotel,
  fetchHotels,
  updateHotel,
} from "../api/hotelsApi";
import type {
  Hotel,
  HotelFormData,
  PaginatedResponse,
} from "@/core/types/api.types";

export function useHotels() {
  const queryClient = useQueryClient();

  const hotelsQuery = useQuery<PaginatedResponse<Hotel>>({
    queryKey: ["hotels"],
    queryFn: fetchHotels,
  });

  const createHotelMutation = useMutation({
    mutationFn: createHotel,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["hotels"] }),
  });

  const updateHotelMutation = useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: HotelFormData }) =>
      updateHotel(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["hotels"] }),
  });

  const deleteHotelMutation = useMutation({
    mutationFn: deleteHotel,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["hotels"] }),
  });

  return {
    hotelsQuery,
    createHotelMutation,
    updateHotelMutation,
    deleteHotelMutation,
  };
}
