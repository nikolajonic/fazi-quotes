import { lazy, Suspense } from "react";
import { Outlet } from "react-router-dom";
import AuthGuard from "../auth/guard/auth-quard";
import MainLayout from "../layouts/main-layout";

export const ROOTS = {
  HOMEPAGE: "/",
  NOT_FOUND: "/not-found",
  QUOTES: "/quotes",
};

const Quotes = lazy(() => import("../pages/quotes/quotes-view"));
const LoadingScreen = lazy(() => import("../pages/loading/loading-screen"));

export const mainRoutes = [
  {
    path: "/",
    element: (
      <Suspense fallback={<LoadingScreen />}>
        <AuthGuard>
          <Outlet />
        </AuthGuard>
      </Suspense>
    ),
    children: [
      {
        path: ROOTS.QUOTES,
        element: (
          <MainLayout>
            <Quotes />
          </MainLayout>
        ),
      },
    ],
  },
];
