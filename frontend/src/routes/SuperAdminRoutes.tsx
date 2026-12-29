import type { RouteObject } from "react-router-dom";
import { SuperAdminLayout } from "../layouts/SuperAdminLayout";
import { SuperAdminDashboard } from "../pages/super-admin/SuperAdminDashboard";
import { CompaniesPage } from "../pages/super-admin/CompaniesPage";
export const superAdminRoutes: RouteObject[] = [
  {
    path: "platform",
    element: <SuperAdminLayout />,
    children: [
      { index: true, element: <SuperAdminDashboard /> },
      { path: "companies", element: <CompaniesPage /> },
      { path: "subscriptions", element: <CompaniesPage /> },
      { path: "users", element: <CompaniesPage /> },
    ],
  },
];
