import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { ToastProvider } from "./components/toast";
import { AuthProvider } from "./auth/auth-provider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import Router from "./sections";

const routes = Router();

const queryClient = new QueryClient({});

const router = createBrowserRouter(routes);

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <AuthProvider>
          <RouterProvider router={router} />
        </AuthProvider>
      </ToastProvider>
    </QueryClientProvider>
  );
}

export default App;
