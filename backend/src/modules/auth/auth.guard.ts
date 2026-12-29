import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { TenantRequest } from "../../common/types/request-context";
@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly jwt: JwtService) {}
  async canActivate(context: ExecutionContext) {
    const req = context.switchToHttp().getRequest<TenantRequest>();
    const token = req.headers.authorization?.replace(/^Bearer\s+/i, "");
    if (!token || !req.tenantId)
      throw new UnauthorizedException("Authentication required");
    try {
      const payload = await this.jwt.verifyAsync<{
        sub: string;
        tenantId: string;
        membershipId: string;
        role: string;
        email?: string;
      }>(token);
      if (payload.tenantId !== req.tenantId)
        throw new UnauthorizedException("Token tenant mismatch");
      req.user = {
        userId: payload.sub,
        tenantId: payload.tenantId,
        membershipId: payload.membershipId,
        role: payload.role,
        email: payload.email,
      };
      return true;
    } catch {
      throw new UnauthorizedException("Invalid access token");
    }
  }
}
