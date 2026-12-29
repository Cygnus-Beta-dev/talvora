import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Employee, EmployeeDocument } from './employee.schema';
import { TenantRepository } from '../common/repositories/tenant.repository';
@Injectable()
export class EmployeesService {
  private readonly repo: TenantRepository<any>;
  constructor(@InjectModel(Employee.name) model: Model<EmployeeDocument>) { this.repo = new TenantRepository<any>(model as any); }
  list(tenantId: string) { return this.repo.find(tenantId).sort({ createdAt: -1 }).lean(); }
  create(tenantId: string, data: { firstName: string; lastName: string; email: string }) { return this.repo.create(tenantId, data); }
  async get(tenantId: string, id: string) { const item = await this.repo.findById(tenantId, id).lean(); if (!item) throw new NotFoundException('Employee not found'); return item; }
  async update(tenantId: string, id: string, data: Partial<{ firstName: string; lastName: string; email: string; status: string }>) { const item = await this.repo.updateById(tenantId, id, data); if (!item) throw new NotFoundException('Employee not found'); return item; }
  async remove(tenantId: string, id: string) { const result = await this.repo.deleteById(tenantId, id); if (!result.deletedCount) throw new NotFoundException('Employee not found'); return { success: true }; }
}
