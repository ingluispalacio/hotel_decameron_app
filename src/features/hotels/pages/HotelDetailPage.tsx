import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Hotel,
  DoorOpen,
  BedDouble,
  Users,
  Plus,
  Trash2,
} from "lucide-react";
import { toast } from "sonner"; // 👈 importar toast
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { useHotelConfiguration } from "../hooks/useHotelConfiguration";
import { HotelConfigurationForm } from "../components/HotelConfigurationForm";
import type { HotelConfigurationData } from "@/core/types/api.types";
import { ConfirmDialog } from "@/shared/components/ui/ConfirmDialog";
import { useConfirm } from "@/shared/hooks/useConfirm";
import { Spinner } from "@/shared/components/ui/Spinner";

export default function HotelDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);
  const { confirm, isOpen, options, handleConfirm, handleCancel } =
    useConfirm();

  const { configurationQuery, createMutation, deleteMutation } =
    useHotelConfiguration(id);

  const data = configurationQuery.data;
  const configurations = data?.configurations ?? [];
  const maxRooms = data?.max_rooms ?? 0;
  const totalAssigned = configurations.reduce((sum, c) => sum + c.quantity, 0);
  const remainingCapacity = maxRooms - totalAssigned;

  const handleAddConfiguration = (
    values: Omit<HotelConfigurationData, "hotel_id">,
  ) => {
    if (!id) return;
    createMutation.mutate(
      { hotelId: id, data: values },
      {
        onSuccess: () => {
          toast.success("Habitación asignada correctamente");
          setShowForm(false);
        },
        onError: (error) => {
          toast.error(error?.message || "Error al asignar la habitación");
        },
      },
    );
  };

  const handleDelete = async (configId: string) => {
    const confirmed = await confirm({
      title: "Eliminar configuración",
      message:
        "¿Quitar esta asignación de habitación? Se liberará la capacidad.",
      confirmText: "Eliminar",
      variant: "danger",
    });
    if (confirmed) {
      deleteMutation.mutate(configId, {
        onSuccess: () => {
          toast.success("Configuración eliminada correctamente"); // 👈 éxito
        },
        onError: (error) => {
          toast.error(error?.message || "Error al eliminar la configuración"); // 👈 error
        },
      });
    }
  };

  if (configurationQuery.isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <Spinner />
      </div>
    );
  }

  if (configurationQuery.error) {
    return (
      <div className="p-6 text-center text-red-500">
        Error al cargar los detalles del hotel
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4 md:p-6 max-w-5xl mx-auto">
      {/* Header con botón volver */}
      <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => navigate("/hotels")}>
            <ArrowLeft className="w-4 h-4 mr-1" />
            Volver
          </Button>
          <div className="p-2 bg-blue-100 rounded-xl text-blue-700">
            <Hotel className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">
              {data?.hotel_name}
            </h1>
            <p className="text-sm text-gray-500">
              Detalle y configuración de habitaciones
            </p>
          </div>
        </div>
      </div>

      {/* Tarjeta con resumen */}
      <Card className="p-4 bg-linear-to-r from-blue-50 to-white border-blue-200">
        <div className="flex items-center gap-6 flex-wrap">
          <div className="flex items-center gap-2">
            <DoorOpen className="w-5 h-5 text-blue-600" />
            <span className="font-medium">Capacidad máxima:</span>
            <span>{maxRooms} habitaciones</span>
          </div>
          <div className="flex items-center gap-2">
            <BedDouble className="w-5 h-5 text-green-600" />
            <span className="font-medium">Habitaciones asignadas:</span>
            <span>{totalAssigned}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-medium">Disponibles:</span>
            <span
              className={`font-bold ${remainingCapacity > 0 ? "text-green-600" : "text-red-600"}`}
            >
              {remainingCapacity}
            </span>
          </div>
        </div>
      </Card>

      {/* Botón para agregar nueva configuración (solo si hay capacidad) */}
      {remainingCapacity > 0 && !showForm && (
        <div className="flex justify-end">
          <Button onClick={() => setShowForm(true)} className="gap-2">
            <Plus className="w-4 h-4" />
            Asignar habitación
          </Button>
        </div>
      )}

      {/* Formulario para agregar configuración */}
      {showForm && (
        <Card className="p-4 border-t-4 border-t-blue-500">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">
              Nueva configuración de habitación
            </h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowForm(false)}
            >
              Cancelar
            </Button>
          </div>
          <HotelConfigurationForm
            maxQuantity={remainingCapacity}
            onSubmit={handleAddConfiguration}
            isSubmitting={createMutation.isPending}
          />
        </Card>
      )}

      {/* Lista de configuraciones existentes */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Configuraciones actuales</h2>
        {!configurationQuery.isFetching && (
          <>
            {configurations.length === 0 && (
              <Card className="text-center py-8 text-gray-500">
                No hay configuraciones de habitación asignadas.
              </Card>
            )}
            <div className="grid gap-3">
              {configurations.map((config, idx) => (
                <Card
                  key={config.id || idx}
                  className="p-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3"
                >
                  {/* ... contenido de cada configuración ... */}
                  <div className="grid grid-cols-2 gap-3 flex-1">
                    <div className="flex items-center gap-2">
                      <BedDouble className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600">Tipo:</span>
                      <span className="font-medium">{config.room_type}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600">Acomodación:</span>
                      <span className="font-medium">
                        {config.accommodation}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <DoorOpen className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600">Cantidad:</span>
                      <span className="font-medium">{config.quantity}</span>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(config.id!)}
                    className="text-red-500 hover:text-red-700"
                    disabled={deleteMutation.isPending}
                  >
                    {deleteMutation.isPending ? (
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-red-500 border-t-transparent" />
                    ) : (
                      <Trash2 className="w-4 h-4" />
                    )}
                  </Button>
                </Card>
              ))}
            </div>
            <ConfirmDialog
              isOpen={isOpen}
              title={options?.title ?? ""}
              message={options?.message ?? ""}
              confirmText={options?.confirmText}
              cancelText={options?.cancelText}
              variant={options?.variant}
              onConfirm={handleConfirm}
              onCancel={handleCancel}
            />
          </>
        )}
      </div>
    </div>
  );
}
