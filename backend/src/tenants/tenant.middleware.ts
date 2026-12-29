import { Injectable, NestMiddleware, UnauthorizedException } from '@nestjs/common';
import { FastifyReply, FastifyRequest } from 'fastify';
import { TenantService } from './tenant.service';
import { TenantRequest } from '../common/types/request-context';

@Injectable()
export class TenantMiddleware implements NestMiddleware {
  constructor(private readonly tenants: TenantService) {}
  async use(req: FastifyRequest, _res: FastifyReply, next: () => void) {
    const request = req as TenantRequest;
    if (req.url.startsWith('/api/auth/register-company') || req.url.startsWith('/api/platform')) return next();
    request.tenantId = await this.tenants.resolveFromHostname(req.hostname);
    if (!request.tenantId) throw new UnauthorizedException('Missing tenant context');
    next();
  }
}
