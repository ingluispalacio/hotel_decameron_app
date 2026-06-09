import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  fetchHotelConfiguration,
  createHotelConfiguration,
  deleteHotelConfiguration,
} from "../api/hotelConfigurationApi";
import type { HotelConfigurationData } from "@/core/types/api.types";

export function useHotelConfiguration(hotelId: string | undefined) {
  const queryClient = useQueryClient();

  const configurationQuery = useQuery({
    queryKey: ["hotel-configuration", hotelId],
    queryFn: () => fetchHotelConfiguration(hotelId!),
    enabled: !!hotelId,
  });

  const createMutation = useMutation({
    mutationFn: ({ hotelId, data }: { hotelId: string; data: Omit<HotelConfigurationData, "hotel_id"> }) =>
      createHotelConfiguration(hotelId, data),
    onSuccess: (_, { hotelId }) => {
      queryClient.invalidateQueries({
        queryKey: ["hotel-configuration", hotelId],
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteHotelConfiguration,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["hotel-configuration", hotelId],
      });
    },
  });

  return { configurationQuery, createMutation, deleteMutation };
}