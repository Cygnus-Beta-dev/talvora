import { Body, Controller, Delete, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import Joi from 'joi';
import { EmployeesService } from './employees.service';
import { AuthGuard } from '../auth/auth.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';
import { JoiValidationPipe } from '../common/validation/joi-validation.pipe';
import type { TenantRequest } from '../common/types/request-context';
const createSchema = Joi.object({ firstName: Joi.string().trim().min(1).max(80).required(), lastName: Joi.string().trim().min(1).max(80).required(), email: Joi.string().email().required() });
const updateSchema = Joi.object({ firstName: Joi.string().trim().min(1).max(80), lastName: Joi.string().trim().min(1).max(80), email: Joi.string().email(), status: Joi.string().valid('ACTIVE', 'TERMINATED') }).min(1);
@Controller('api/employees')
@UseGuards(AuthGuard, RolesGuard)
export class EmployeesController {
  constructor(private readonly service: EmployeesService) {}
  @Get() list(@Req() req: TenantRequest) { return this.service.list(req.tenantId!); }
  @Post() @Roles('COMPANY_ADMIN', 'HR') create(@Req() req: TenantRequest, @Body(new JoiValidationPipe(createSchema)) body: any) { return this.service.create(req.tenantId!, body); }
  @Get(':id') get(@Req() req: TenantRequest, @Param('id') id: string) { return this.service.get(req.tenantId!, id); }
  @Patch(':id') @Roles('COMPANY_ADMIN', 'HR') update(@Req() req: TenantRequest, @Param('id') id: string, @Body(new JoiValidationPipe(updateSchema)) body: any) { return this.service.update(req.tenantId!, id, body); }
  @Delete(':id') @Roles('COMPANY_ADMIN') remove(@Req() req: TenantRequest, @Param('id') id: string) { return this.service.remove(req.tenantId!, id); }
}
