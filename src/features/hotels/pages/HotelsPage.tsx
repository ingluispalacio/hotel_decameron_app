import { useState, useEffect } from "react";
import { useHotels } from "../hooks/useHotels";
import { HotelsTable } from "../components/HotelsTable";
import { HotelsGridView } from "../components/HotelsGridView";
import { HotelForm } from "../components/HotelForm";
import { Card } from "@/shared/components/ui/Card";
import { ErrorFallback } from "@/shared/components/ui/ErrorFallback";
import { Button } from "@/shared/components/ui/Button";
import { TableSkeleton } from "@/shared/components/ui/skeletons/TableSkeleton";
import { CardSkeleton } from "@/shared/components/ui/skeletons/CardSkeleton";
import type { HotelFormData } from "@/core/types/api.types";
import { useAuth } from "@/core/auth/useAuth";
import {
  Building2,
  Plus,
  Eye,
  Hotel,
  ArrowLeft,
  LayoutGrid,
  Table,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useConfirm } from '@/shared/hooks/useConfirm';
import { ConfirmDialog } from "@/shared/components/ui/ConfirmDialog";

// Hook correcto para detectar pantallas pequeñas (sin setState síncrono en el efecto)
function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);

  useEffect(() => {
    const media = window.matchMedia(query);
    const listener = (event: MediaQueryListEvent) => setMatches(event.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, [query]);

  return matches;
}

export default function HotelsPage() {
  const [showForm, setShowForm] = useState(false);
  const [viewMode, setViewMode] = useState<"table" | "grid">("table");
  const { confirm, isOpen, options, handleConfirm, handleCancel } = useConfirm();

  const { user } = useAuth();
  const isAdmin = user?.role_title === "ADMIN";

  const { hotelsQuery, createHotelMutation, deleteHotelMutation } = useHotels();

  const pagination = hotelsQuery.data;
  const hotels = pagination?.data ?? [];

  const navigate = useNavigate();

  const isSmallScreen = useMediaQuery("(max-width: 768px)");
  const effectiveViewMode = isSmallScreen ? "grid" : viewMode;

  const handleViewDetails = (id: string) => {
    navigate(`/hotels/${id}`);
  };

  const handleCreateHotel = (values: HotelFormData) => {
    createHotelMutation.mutate(values);
    setShowForm(false);
  };

  const handleCancelForm = () => {
    setShowForm(false);
  };

  const handleDeleteHotel = (id: string) => {
    confirm({
      title: "Eliminar hotel",
      message: "¿Estás seguro de que quieres eliminar este hotel? Esta acción no se puede deshacer.",
      confirmText: "Eliminar",
      cancelText: "Cancelar",
      variant: "danger",
    }).then((confirmed) => {
      if (confirmed) {
        deleteHotelMutation.mutate(id);
      }
    });
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-start">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 rounded-xl text-blue-700">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">
              Hoteles
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">
              Gestiona hoteles y habitaciones.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Toggle view mode - solo visible en pantallas grandes */}
          {!showForm && hotels.length > 0 && !isSmallScreen && (
            <div className="flex items-center gap-1 p-1 bg-gray-100 rounded-lg">
              <button
                onClick={() => setViewMode("table")}
                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                  viewMode === "table"
                    ? "bg-white shadow-sm text-blue-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}
                title="Vista tabla"
              >
                <Table className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("grid")}
                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                  viewMode === "grid"
                    ? "bg-white shadow-sm text-blue-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}
                title="Vista tarjetas"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Botón agregar hotel */}
          {isAdmin && !showForm && (
            <Button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-2 bg-blue-600 text-white hover:bg-blue-700"
            >
              <Plus className="w-4 h-4" />
              Agregar hotel
            </Button>
          )}
        </div>
      </div>

      {/* ERROR STATE */}
      {hotelsQuery.error && <ErrorFallback error={hotelsQuery.error} />}

      {/* CLIENT INFO CARD */}
      {!isAdmin && (
        <Card className="bg-blue-50 border border-blue-100 shadow-sm">
          <div className="flex items-center gap-3 text-blue-800">
            <Eye className="w-5 h-5 shrink-0" />
            <p className="text-sm font-medium">
              Tu cuenta <span className="font-bold">CLIENTE</span> solo permite
              consultar hoteles.
            </p>
          </div>
        </Card>
      )}

      {/* FORMULARIO */}
      {isAdmin && showForm && (
        <Card className="overflow-hidden border-t-4 border-t-blue-500 shadow-sm">
          <div className="p-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-800">
                Nuevo hotel
              </h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCancelForm}
                className="text-gray-500 hover:text-gray-700"
              >
                <ArrowLeft className="w-4 h-4 mr-1" />
                Volver
              </Button>
            </div>
            <HotelForm submitLabel="Crear hotel" onSubmit={handleCreateHotel} />
          </div>
        </Card>
      )}

      {/* CONTENIDO PRINCIPAL */}
      {isAdmin && !showForm && (
        <>
          {hotelsQuery.isLoading && (
            <div className="space-y-4">
              {effectiveViewMode === "table" ? <TableSkeleton /> : <CardSkeleton />}
            </div>
          )}

          {!hotelsQuery.isLoading && hotels.length === 0 && (
            <Card className="text-center py-12 border border-dashed border-gray-300 bg-gray-50">
              <div className="flex flex-col items-center gap-4">
                <div className="p-3 bg-gray-100 rounded-full text-gray-400">
                  <Hotel className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <p className="text-gray-600 font-medium">
                    No hay hoteles registrados
                  </p>
                  <p className="text-sm text-gray-400">
                    Comienza agregando el primer hotel.
                  </p>
                </div>
                <Button
                  onClick={() => setShowForm(true)}
                  className="flex items-center gap-2 bg-blue-600 text-white hover:bg-blue-700"
                >
                  <Plus className="w-4 h-4" />
                  Crear primer hotel
                </Button>
              </div>
            </Card>
          )}

          {!hotelsQuery.isLoading && hotels.length > 0 && (
            <Card className="overflow-hidden">
              {effectiveViewMode === "table" ? (
                <HotelsTable
                  hotels={hotels}
                  onDelete={isAdmin ? handleDeleteHotel : undefined}
                  onViewDetails={handleViewDetails}
                />
              ) : (
                <HotelsGridView
                  hotels={hotels}
                  onDelete={isAdmin ? handleDeleteHotel : undefined}
                  isAdmin={isAdmin}
                  onViewDetails={handleViewDetails}
                />
              )}
            </Card>
          )}

          {/* Paginación (opcional) */}
          {pagination && pagination.total > pagination.per_page && (
            <div className="flex justify-center mt-4">
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={pagination.current_page === 1}
                >
                  Anterior
                </Button>
                <span className="px-3 py-1 text-sm text-gray-600">
                  Página {pagination.current_page} de{" "}
                  {Math.ceil(pagination.total / pagination.per_page)}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={
                    pagination.current_page * pagination.per_page >=
                    pagination.total
                  }
                >
                  Siguiente
                </Button>
              </div>
            </div>
          )}
        </>
      )}

      {/* CLIENTES */}
      {!isAdmin && (
        <>
          {hotelsQuery.isLoading && <TableSkeleton />}
          {!hotelsQuery.isLoading && hotels.length === 0 && (
            <Card className="text-center py-12 border border-dashed border-gray-300 bg-gray-50">
              <Hotel className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-600 font-medium">
                No hay hoteles disponibles
              </p>
            </Card>
          )}
          {!hotelsQuery.isLoading && hotels.length > 0 && (
            <Card className="overflow-hidden shadow-sm">
              <HotelsTable hotels={hotels} />
            </Card>
          )}
        </>
      )}
      <ConfirmDialog
        isOpen={isOpen}
        title={options?.title ?? ''}
        message={options?.message ?? ''}
        confirmText={options?.confirmText}
        cancelText={options?.cancelText}
        variant={options?.variant}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />
    </div>
  );
}