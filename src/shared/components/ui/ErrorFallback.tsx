// shared/components/ui/ErrorFallback.tsx
import { type ReactNode } from 'react'
import { AlertCircle, RefreshCw } from 'lucide-react'
import { Button } from './Button'

interface Props {
  error: unknown
  children?: ReactNode
  onRetry?: () => void
}

export function ErrorFallback({ error, children, onRetry }: Props) {
  const errorMessage =
    error instanceof Error ? error.message : String(error)

  return (
    <div className="border-l-4 border-red-500 bg-red-50 rounded-r-lg p-4 flex flex-col sm:flex-row items-start gap-3 shadow-sm">
      <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
      <div className="flex-1">
        <p className="text-sm font-medium text-red-800">
          Error al cargar los datos
        </p>
        <pre className="text-xs text-red-700 mt-1 bg-red-100 p-2 rounded overflow-auto max-h-32">
          {errorMessage}
        </pre>
        {children && <div className="mt-2">{children}</div>}
      </div>
      {onRetry && (
        <Button
          variant="outline"
          size="sm"
          onClick={onRetry}
          className="border-red-300 text-red-700 hover:bg-red-100"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Reintentar
        </Button>
      )}
    </div>
  )
}