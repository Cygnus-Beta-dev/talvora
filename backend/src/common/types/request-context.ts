import { FastifyRequest } from 'fastify';

export interface AuthUser {
  userId: string;
  tenantId: string;
  membershipId: string;
  role: string;
}

export type TenantRequest = FastifyRequest & {
  tenantId?: string;
  user?: AuthUser;
};
