export function Spinner() {
  return (
    <div role="status" className="inline-flex items-center gap-2">
      <div
        className="h-6 w-6 animate-spin rounded-full border-4 border-current border-t-transparent text-blue-500"
        aria-hidden="true"
      />
      <span className="text-sm text-gray-600">Cargando...</span>
      <span className="sr-only">Cargando contenido</span>
    </div>
  );
}