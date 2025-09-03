import { Navigate } from "react-router-dom";
import AuthGuard from "../auth/guard/auth-quard";
import NotFound from "../pages/not-found/not-fount-screen";

import { authRoutes } from "./auth";
import { mainRoutes } from "./main";

const ROOTS = {
  HOMEPAGE: "/",
  NOT_FOUND: "/not-found",
};

export default function Router() {
  return [
    {
      path: ROOTS.HOMEPAGE,
      element: (
        <AuthGuard>
          <Navigate to={ROOTS.HOMEPAGE} replace />
        </AuthGuard>
      ),
    },

    ...authRoutes,

    ...mainRoutes,

    { path: "*", element: <NotFound /> },
  ];
}
