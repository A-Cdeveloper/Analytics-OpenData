import { AppLayout } from "@/components/layout";
import HomePage from "@/pages/HomePage";
import { createBrowserRouter } from "react-router";
import { navbarRoutes } from "./routes";

import ReportsPage from "@/pages/ReportsPage";
import SettingsPage from "@/pages/SettingsPage";
import ErrorFallback from "@/components/ErrorFallback";
import NotFound from "@/pages/NotFound";
import TrendsPage from "@/pages/DevicesPage";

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
        element: <TrendsPage />,
      },
      {
        path: navbarRoutes[2].href, // "/reports"
        element: <ReportsPage />,
      },
      {
        path: navbarRoutes[3].href, // "/settings"
        element: <SettingsPage />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);
