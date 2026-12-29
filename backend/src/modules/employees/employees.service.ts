import { ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Employee, EmployeeDocument } from "./employee.schema";
import { TenantRepository } from "../../common/repositories/tenant.repository";
import { AuthUser } from "../../common/types/request-context";
import { ROLES } from "../../common/auth/roles";
@Injectable()
export class EmployeesService {
  private readonly repo: TenantRepository<any>;
  constructor(@InjectModel(Employee.name) model: Model<EmployeeDocument>) {
    this.repo = new TenantRepository<any>(model as any);
  }
  list(tenantId: string, actor: AuthUser) {
    const filter = actor.role === ROLES.MANAGER
      ? { managerId: actor.userId }
      : actor.role === ROLES.EMPLOYEE
        ? { $or: [{ userId: actor.userId }, ...(actor.email ? [{ email: actor.email }] : [])] }
        : {};
    return this.repo.find(tenantId, filter).sort({ createdAt: -1 }).lean();
  }
  create(
    tenantId: string,
    data: { firstName: string; lastName: string; email: string },
  ) {
    return this.repo.create(tenantId, data);
  }
  async get(tenantId: string, id: string, actor: AuthUser) {
    const item = await this.repo.findById(tenantId, id).lean();
    if (!item) throw new NotFoundException("Employee not found");
    this.assertCanRead(item, actor);
    return item;
  }
  async update(
    tenantId: string,
    id: string,
    actor: AuthUser,
    data: Partial<{
      firstName: string;
      lastName: string;
      email: string;
      status: string;
    }>,
  ) {
    if (![ROLES.COMPANY_ADMIN, ROLES.HR].includes(actor.role as typeof ROLES.COMPANY_ADMIN)) throw new ForbiddenException("You cannot update this employee");
    const item = await this.repo.updateById(tenantId, id, data);
    if (!item) throw new NotFoundException("Employee not found");
    return item;
  }
  async remove(tenantId: string, id: string, actor: AuthUser) {
    if (actor.role !== ROLES.COMPANY_ADMIN) throw new ForbiddenException("You cannot delete employees");
    const result = await this.repo.deleteById(tenantId, id);
    if (!result.deletedCount) throw new NotFoundException("Employee not found");
    return { success: true };
  }

  private assertCanRead(item: any, actor: AuthUser) {
    if ([ROLES.COMPANY_ADMIN, ROLES.HR].includes(actor.role as typeof ROLES.COMPANY_ADMIN)) return;
    if (actor.role === ROLES.MANAGER && String(item.managerId ?? "") === actor.userId) return;
    if (actor.role === ROLES.EMPLOYEE && (String(item.userId ?? "") === actor.userId || item.email === actor.email)) return;
    throw new ForbiddenException("You cannot access this employee");
  }
}
