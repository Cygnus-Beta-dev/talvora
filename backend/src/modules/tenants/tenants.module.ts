import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { Company, CompanySchema } from "../../companies/company.schema";
import { TenantService } from "./tenant.service";
@Module({
  imports: [
    MongooseModule.forFeature([{ name: Company.name, schema: CompanySchema }]),
  ],
  providers: [TenantService],
  exports: [TenantService],
})
export class TenantsModule {}
