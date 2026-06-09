import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./core/config/queryClient";
import { AuthProvider } from "./core/auth/authProvider";
import { Toaster } from "sonner";
import { AppRouter } from "./router/AppRouter";

function App() {
  return (
    <>
      <Toaster richColors position="top-right" closeButton />
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <AppRouter />
        </AuthProvider>
      </QueryClientProvider>
    </>
  );
}

export default App;