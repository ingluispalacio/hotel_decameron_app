# Hotel Decameron App

Aplicación web desarrollada en React + TypeScript para la administración de hoteles y sus configuraciones de alojamiento.

La aplicación permite gestionar hoteles, visualizar información detallada de cada uno y administrar las configuraciones de habitaciones y acomodaciones permitidas según las reglas de negocio definidas por la organización.

---

# Objetivo

Centralizar la gestión de hoteles y sus configuraciones de alojamiento mediante una interfaz moderna, escalable y fácil de mantener.

La solución consume una API REST y proporciona funcionalidades para:

- Consultar hoteles registrados.
- Crear nuevos hoteles.
- Editar información de hoteles.
- Visualizar detalles de hoteles.
- Gestionar configuraciones de habitaciones.
- Administrar tipos de acomodación.
- Controlar acceso mediante autenticación y roles.

---

# Tecnologías Utilizadas

## Frontend

- React 19
- TypeScript
- Vite
- React Router
- React Query (TanStack Query)
- React Hook Form
- Zod
- Axios
- Lucide React

## Calidad de Código

- ESLint
- Prettier

## Testing

- Vitest
- Testing Library
- Jest DOM

---

# Arquitectura

El proyecto sigue una arquitectura modular basada en Feature-Based Architecture.

```text
src/
│
├── core/
├── features/
├── shared/
├── router/
└── assets/
```

---

# Estructura del Proyecto

## Core

Contiene funcionalidades globales de la aplicación.

```text
core/
├── auth/
├── config/
├── error/
└── types/
```

### auth

Manejo de autenticación y autorización.

```text
auth/
├── authProvider.tsx
├── authService.ts
├── requireAuth.tsx
├── requireRole.tsx
├── useAuth.ts
└── context.ts
```

Responsabilidades:

- Inicio de sesión.
- Almacenamiento de sesión.
- Protección de rutas.
- Control de roles.
- Gestión del usuario autenticado.

---

### config

Configuraciones globales.

```text
config/
├── axios.ts
└── queryClient.ts
```

Responsabilidades:

- Configuración centralizada de Axios.
- Configuración de React Query.
- Manejo de interceptores HTTP.

---

### error

Manejo centralizado de errores.

```text
error/
└── ApiError.ts
```

Responsabilidades:

- Estandarizar errores provenientes del backend.
- Facilitar manejo de excepciones.

---

### types

Definiciones globales de tipos.

```text
types/
└── api.types.ts
```

Responsabilidades:

- Contratos TypeScript.
- Interfaces compartidas.

---

# Features

Contiene los módulos funcionales de la aplicación.

```text
features/
├── auth/
├── hotels/
└── errors/
```

---

## Módulo Auth

Responsable de la autenticación del sistema.

```text
auth/
├── api/
├── hooks/
└── pages/
```

### Funcionalidades

- Login.
- Consulta de perfil.
- Página de bienvenida.
- Gestión de sesión.

---

## Módulo Hotels

Es el núcleo funcional de la aplicación.

```text
hotels/
├── api/
├── components/
├── hooks/
└── pages/
```

### APIs

```text
api/
├── hotelsApi.ts
├── hotelConfigurationApi.ts
├── roomTypeApi.ts
├── accommodationApi.ts
└── citiesApi.ts
```

Responsabilidades:

- Comunicación con backend.
- Gestión de hoteles.
- Configuración hotelera.
- Tipos de habitación.
- Tipos de acomodación.
- Ciudades.

---

### Componentes

```text
components/
├── HotelCard.tsx
├── HotelForm.tsx
├── HotelConfigurationForm.tsx
├── HotelsGridView.tsx
└── HotelsTable.tsx
```

Responsabilidades:

- Formularios.
- Visualización de hoteles.
- Tablas.
- Tarjetas informativas.

---

### Hooks

```text
hooks/
├── useHotels.ts
├── useHotelConfiguration.ts
├── useRoomTypes.ts
├── useAccommodations.ts
└── useCities.ts
```

Responsabilidades:

- Encapsular lógica de negocio.
- Manejo de estados de carga.
- Manejo de consultas y mutaciones.

---

### Pages

```text
pages/
├── HotelsPage.tsx
└── HotelDetailPage.tsx
```

Responsabilidades:

- Pantallas principales del módulo.
- Orquestación de componentes.

---

## Módulo Errors

Manejo de errores y accesos no autorizados.

```text
errors/
└── pages/
    ├── NotFoundPage.tsx
    └── UnauthorizedPage.tsx
```

---

# Shared

Contiene elementos reutilizables.

```text
shared/
├── components/
├── hooks/
└── layout/
```

---

## UI Components

```text
components/ui/
├── Button.tsx
├── Card.tsx
├── ConfirmDialog.tsx
├── ErrorFallback.tsx
├── Spinner.tsx
└── skeletons/
```

Responsabilidades:

- Componentes reutilizables.
- Consistencia visual.
- Estados de carga.

---

## Layout

```text
layout/
├── app-layout/
├── header/
└── sidebar/
```

Responsabilidades:

- Estructura visual general.
- Navegación.
- Encabezado.
- Menú lateral.

---

# Flujo General

1. Usuario inicia sesión.
2. Se valida autenticación.
3. Se cargan hoteles desde la API.
4. Se pueden crear o editar hoteles.
5. Se administran configuraciones de habitaciones.
6. React Query mantiene sincronizados los datos.
7. Axios gestiona la comunicación con el backend.

---

# Instalación

## Requisitos

- Node.js 22+
- pnpm 10+

---

## Clonar proyecto

```bash
git clone <repository-url>
```

---

## Instalar dependencias

```bash
pnpm install
```

---

## Variables de entorno

Crear archivo:

```bash
.env
```

Ejemplo:

```env
VITE_API_URL=http://localhost:8000/api
```

---

## Ejecutar en desarrollo

```bash
pnpm dev
```

---

## Compilar producción

```bash
pnpm build
```

---

## Vista previa de producción

```bash
pnpm preview
```

---

# Principios Aplicados

- Separation of Concerns
- Feature Based Architecture
- Reusabilidad de Componentes
- Type Safety con TypeScript
- Gestión eficiente de estado servidor con React Query
- Formularios tipados con React Hook Form y Zod
- Protección de rutas basada en roles
- Manejo centralizado de errores

---

# Autor

Luis Enrique Palacio Dimas

Prueba Técnica - Sistema de Gestión Hotelera