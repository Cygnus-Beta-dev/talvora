"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmployeesService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const employee_schema_1 = require("./employee.schema");
const tenant_repository_1 = require("../../common/repositories/tenant.repository");
const roles_1 = require("../../common/auth/roles");
let EmployeesService = class EmployeesService {
    repo;
    constructor(model) {
        this.repo = new tenant_repository_1.TenantRepository(model);
    }
    list(tenantId, actor) {
        const filter = actor.role === roles_1.ROLES.MANAGER
            ? { managerId: actor.userId }
            : actor.role === roles_1.ROLES.EMPLOYEE
                ? { $or: [{ userId: actor.userId }, ...(actor.email ? [{ email: actor.email }] : [])] }
                : {};
        return this.repo.find(tenantId, filter).sort({ createdAt: -1 }).lean();
    }
    create(tenantId, data) {
        return this.repo.create(tenantId, data);
    }
    async get(tenantId, id, actor) {
        const item = await this.repo.findById(tenantId, id).lean();
        if (!item)
            throw new common_1.NotFoundException("Employee not found");
        this.assertCanRead(item, actor);
        return item;
    }
    async update(tenantId, id, actor, data) {
        if (![roles_1.ROLES.COMPANY_ADMIN, roles_1.ROLES.HR].includes(actor.role))
            throw new common_1.ForbiddenException("You cannot update this employee");
        const item = await this.repo.updateById(tenantId, id, data);
        if (!item)
            throw new common_1.NotFoundException("Employee not found");
        return item;
    }
    async remove(tenantId, id, actor) {
        if (actor.role !== roles_1.ROLES.COMPANY_ADMIN)
            throw new common_1.ForbiddenException("You cannot delete employees");
        const result = await this.repo.deleteById(tenantId, id);
        if (!result.deletedCount)
            throw new common_1.NotFoundException("Employee not found");
        return { success: true };
    }
    assertCanRead(item, actor) {
        if ([roles_1.ROLES.COMPANY_ADMIN, roles_1.ROLES.HR].includes(actor.role))
            return;
        if (actor.role === roles_1.ROLES.MANAGER && String(item.managerId ?? "") === actor.userId)
            return;
        if (actor.role === roles_1.ROLES.EMPLOYEE && (String(item.userId ?? "") === actor.userId || item.email === actor.email))
            return;
        throw new common_1.ForbiddenException("You cannot access this employee");
    }
};
exports.EmployeesService = EmployeesService;
exports.EmployeesService = EmployeesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(employee_schema_1.Employee.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], EmployeesService);
