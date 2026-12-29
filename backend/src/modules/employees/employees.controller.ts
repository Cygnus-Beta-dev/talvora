import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from "@nestjs/common";
import Joi from "joi";
import { EmployeesService } from "./employees.service";
import { AuthGuard } from "../auth/auth.guard";
import { Permissions } from "../../common/decorators/permissions.decorator";
import { PermissionsGuard } from "../../common/guards/permissions.guard";
import { PERMISSIONS } from "../../common/auth/roles";
import { JoiValidationPipe } from "../../common/validation/joi-validation.pipe";
import type { TenantRequest } from "../../common/types/request-context";
const createSchema = Joi.object({
  firstName: Joi.string().trim().min(1).max(80).required(),
  lastName: Joi.string().trim().min(1).max(80).required(),
  email: Joi.string().email().required(),
});
const updateSchema = Joi.object({
  firstName: Joi.string().trim().min(1).max(80),
  lastName: Joi.string().trim().min(1).max(80),
  email: Joi.string().email(),
  status: Joi.string().valid("ACTIVE", "TERMINATED"),
}).min(1);
@Controller("employees")
@UseGuards(AuthGuard, PermissionsGuard)
export class EmployeesController {
  constructor(private readonly service: EmployeesService) {}
  @Get() @Permissions(PERMISSIONS.READ_EMPLOYEES) list(@Req() req: TenantRequest) {
    return this.service.list(req.tenantId!, req.user!);
  }
  @Post() @Permissions(PERMISSIONS.CREATE_EMPLOYEES) create(
    @Req() req: TenantRequest,
    @Body(new JoiValidationPipe(createSchema)) body: any,
  ) {
    return this.service.create(req.tenantId!, body);
  }
  @Get(":id") @Permissions(PERMISSIONS.READ_EMPLOYEES) get(@Req() req: TenantRequest, @Param("id") id: string) {
    return this.service.get(req.tenantId!, id, req.user!);
  }
  @Patch(":id") @Permissions(PERMISSIONS.UPDATE_EMPLOYEES) update(
    @Req() req: TenantRequest,
    @Param("id") id: string,
    @Body(new JoiValidationPipe(updateSchema)) body: any,
  ) {
    return this.service.update(req.tenantId!, id, req.user!, body);
  }
  @Delete(":id") @Permissions(PERMISSIONS.DELETE_EMPLOYEES) remove(
    @Req() req: TenantRequest,
    @Param("id") id: string,
  ) {
    return this.service.remove(req.tenantId!, id, req.user!);
  }
}
