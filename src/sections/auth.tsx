import { Suspense, lazy } from "react";
import { Outlet } from "react-router-dom";

import GuestGuard from "../auth/guard/guest-guard";
import AuthLayout from "../layouts/auth-layout";

const Login = lazy(() => import("../pages/login/login-view"));
const LoadingScreen = lazy(() => import("../pages/loading/loading-screen"));

export const ROOTS = {
  LOGIN: "login",
};

export const authRoutes = [
  {
    path: "/",
    element: (
      <Suspense fallback={<LoadingScreen />}>
        <GuestGuard>
          <Outlet />
        </GuestGuard>
      </Suspense>
    ),
    children: [
      {
        path: ROOTS.LOGIN,
        element: (
          <AuthLayout>
            <Login />
          </AuthLayout>
        ),
      },
    ],
  },
];
