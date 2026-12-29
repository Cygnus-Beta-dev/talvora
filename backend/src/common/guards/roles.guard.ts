import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { TenantRequest } from "../types/request-context";

export const ROLES_KEY = "roles";

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}
  canActivate(context: ExecutionContext) {
    const roles =
      this.reflector.get<string[]>(ROLES_KEY, context.getHandler()) ?? [];
    if (!roles.length) return true;
    const request = context.switchToHttp().getRequest<TenantRequest>();
    if (!request.user || !roles.includes(request.user.role))
      throw new ForbiddenException("Insufficient permissions");
    return true;
  }
}
