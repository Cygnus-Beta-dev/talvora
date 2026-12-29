import type { RouteObject } from "react-router-dom";
import { ClientAdminLayout } from "../layouts/ClientAdminLayout";
import { ClientAdminDashboard } from "../pages/client-admin/ClientAdminDashboard";
import { EmployeesPage } from "../pages/client-admin/EmployeesPage";
export const tenantRoutes: RouteObject[] = [
  {
    path: "app",
    element: <ClientAdminLayout />,
    children: [
      { index: true, element: <ClientAdminDashboard /> },
      { path: "employees", element: <EmployeesPage /> },
      { path: "insights", element: <ClientAdminDashboard /> },
      { path: "billing", element: <EmployeesPage /> },
      { path: "settings", element: <EmployeesPage /> },
    ],
  },
];
