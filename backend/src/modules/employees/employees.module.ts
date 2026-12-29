import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { JwtModule } from "@nestjs/jwt";
import { Employee, EmployeeSchema } from "./employee.schema";
import { EmployeesController } from "./employees.controller";
import { EmployeesService } from "./employees.service";
import { AuthModule } from "../auth/auth.module";
import { AuthGuard } from "../auth/auth.guard";
import { RolesGuard } from "../../common/guards/roles.guard";
import { PermissionsGuard } from "../../common/guards/permissions.guard";
@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Employee.name, schema: EmployeeSchema },
    ]),
    AuthModule,
    JwtModule.register({
      secret: process.env.JWT_ACCESS_SECRET ?? "development-only-change-me",
    }),
  ],
  controllers: [EmployeesController],
  providers: [EmployeesService, AuthGuard, RolesGuard, PermissionsGuard],
})
export class EmployeesModule {}
