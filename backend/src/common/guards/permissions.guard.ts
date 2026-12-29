import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { TenantRequest } from "../types/request-context";
import { PERMISSIONS_KEY } from "../decorators/permissions.decorator";
import { Permission, roleHasPermission } from "../auth/roles";
@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}
  canActivate(context: ExecutionContext) {
    const permissions =
      this.reflector.get<Permission[]>(PERMISSIONS_KEY, context.getHandler()) ??
      [];
    if (!permissions.length) return true;
    const request = context.switchToHttp().getRequest<TenantRequest>();
    if (
      !request.user ||
      !permissions.every((permission) =>
        roleHasPermission(request.user!.role, permission),
      )
    )
      throw new ForbiddenException("Insufficient permissions");
    return true;
  }
}
