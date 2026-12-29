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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmployeesController = void 0;
const common_1 = require("@nestjs/common");
const joi_1 = __importDefault(require("joi"));
const employees_service_1 = require("./employees.service");
const auth_guard_1 = require("../auth/auth.guard");
const permissions_decorator_1 = require("../../common/decorators/permissions.decorator");
const permissions_guard_1 = require("../../common/guards/permissions.guard");
const roles_1 = require("../../common/auth/roles");
const joi_validation_pipe_1 = require("../../common/validation/joi-validation.pipe");
const createSchema = joi_1.default.object({
    firstName: joi_1.default.string().trim().min(1).max(80).required(),
    lastName: joi_1.default.string().trim().min(1).max(80).required(),
    email: joi_1.default.string().email().required(),
});
const updateSchema = joi_1.default.object({
    firstName: joi_1.default.string().trim().min(1).max(80),
    lastName: joi_1.default.string().trim().min(1).max(80),
    email: joi_1.default.string().email(),
    status: joi_1.default.string().valid("ACTIVE", "TERMINATED"),
}).min(1);
let EmployeesController = class EmployeesController {
    service;
    constructor(service) {
        this.service = service;
    }
    list(req) {
        return this.service.list(req.tenantId, req.user);
    }
    create(req, body) {
        return this.service.create(req.tenantId, body);
    }
    get(req, id) {
        return this.service.get(req.tenantId, id, req.user);
    }
    update(req, id, body) {
        return this.service.update(req.tenantId, id, req.user, body);
    }
    remove(req, id) {
        return this.service.remove(req.tenantId, id, req.user);
    }
};
exports.EmployeesController = EmployeesController;
__decorate([
    (0, common_1.Get)(),
    (0, permissions_decorator_1.Permissions)(roles_1.PERMISSIONS.READ_EMPLOYEES),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], EmployeesController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(),
    (0, permissions_decorator_1.Permissions)(roles_1.PERMISSIONS.CREATE_EMPLOYEES),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)(new joi_validation_pipe_1.JoiValidationPipe(createSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], EmployeesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(":id"),
    (0, permissions_decorator_1.Permissions)(roles_1.PERMISSIONS.READ_EMPLOYEES),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], EmployeesController.prototype, "get", null);
__decorate([
    (0, common_1.Patch)(":id"),
    (0, permissions_decorator_1.Permissions)(roles_1.PERMISSIONS.UPDATE_EMPLOYEES),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)("id")),
    __param(2, (0, common_1.Body)(new joi_validation_pipe_1.JoiValidationPipe(updateSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], EmployeesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(":id"),
    (0, permissions_decorator_1.Permissions)(roles_1.PERMISSIONS.DELETE_EMPLOYEES),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], EmployeesController.prototype, "remove", null);
exports.EmployeesController = EmployeesController = __decorate([
    (0, common_1.Controller)("employees"),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard, permissions_guard_1.PermissionsGuard),
    __metadata("design:paramtypes", [employees_service_1.EmployeesService])
], EmployeesController);
