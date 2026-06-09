import { Suspense, lazy } from "react";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import { AppLayout } from "@/shared/layout/app-layout/AppLayout";
import { RequireAuth } from "@/core/auth/requireAuth";
import { Spinner } from "@/shared/components/ui/Spinner";
import { UnauthorizedPage } from "@/features/errors/pages/UnauthorizedPage";
import { NotFoundPage } from "@/features/errors/pages/NotFoundPage";

// Lazy load pages
const LoginPageLazy = lazy(() => import('../features/auth/pages/LoginPage'))
const WelcomePageLazy = lazy(() => import('../features/auth/pages/WelcomePage'))
const HotelsPageLazy = lazy(() => import('../features/hotels/pages/HotelsPage'))
const HotelDetailPageLazy = lazy(() => import('../features/hotels/pages/HotelDetailPage'))
const ProfilePageLazy = lazy(() => import('../features/auth/pages/ProfilePage'))



const router = createBrowserRouter([
  // Página pública
  {
    path: "/login",
    element: <LoginPageLazy />,
  },
  // Página de error 401 (sin layout, fuera del layout protegido)
  {
    path: "/unauthorized",
    element: <UnauthorizedPage />,
  },
  // Layout protegido (requiere autenticación)
  {
    element: (
      <RequireAuth>
        <AppLayout />
      </RequireAuth>
    ),
    children: [
      { index: true, element: <Navigate to="/welcome" replace /> },
      { path: "welcome", element: <WelcomePageLazy /> },
      { path: "hotels", element: <HotelsPageLazy /> },
      { path: "hotels/:id", element: <HotelDetailPageLazy /> },
      { path: "profile", element: <ProfilePageLazy /> },
    ],
  },
  // 404 - Todas las rutas no definidas
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);

export function AppRouter() {
  return (
    <Suspense fallback={<Spinner />}>
      <RouterProvider router={router} />
    </Suspense>
  );
}