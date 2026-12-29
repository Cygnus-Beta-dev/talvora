import { useRoutes } from "react-router-dom";
import { publicRoutes } from "./PublicRoutes";
import { superAdminRoutes } from "./SuperAdminRoutes";
import { tenantRoutes } from "./TenantRoutes";
export function AppRoutes() {
  return useRoutes([...publicRoutes, ...superAdminRoutes, ...tenantRoutes]);
}
