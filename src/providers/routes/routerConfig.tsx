import { AppLayout } from "@/components/layout";
import { lazy, Suspense } from "react";
import LoadingSpinner from "@/components/LoadingSpinner";
import HomePage from "@/pages/HomePage";
import { createBrowserRouter } from "react-router";
import { navbarRoutes } from "./routes";

const ReportsPage = lazy(() => import("@/pages/ReportsPage"));
const SettingsPage = lazy(() => import("@/pages/SettingsPage"));
import ErrorFallback from "@/components/ErrorFallback";
import NotFound from "@/pages/NotFound";
const TrendsPage = lazy(() => import("@/pages/DevicesPage"));

export const routes = createBrowserRouter([
  {
    element: <AppLayout />,
    errorElement: <ErrorFallback />,
    children: [
      {
        path: navbarRoutes[0].href, // "/"
        element: <HomePage />,
      },
      {
        path: navbarRoutes[1].href, // "/trends"
        element: (
          <Suspense fallback={<LoadingSpinner heightClass="h-24" />}>
            <TrendsPage />
          </Suspense>
        ),
      },
      {
        path: navbarRoutes[2].href, // "/reports"
        element: (
          <Suspense fallback={<LoadingSpinner heightClass="h-24" />}>
            <ReportsPage />
          </Suspense>
        ),
      },
      {
        path: navbarRoutes[3].href, // "/settings"
        element: (
          <Suspense fallback={<LoadingSpinner heightClass="h-24" />}>
            <SettingsPage />
          </Suspense>
        ),
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);
