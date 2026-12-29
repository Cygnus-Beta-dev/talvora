import { Injectable, UnauthorizedException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { Company, CompanyDocument } from "../../companies/company.schema";

@Injectable()
export class TenantService {
  constructor(
    @InjectModel(Company.name)
    private readonly companies: Model<CompanyDocument>,
  ) {}

  async resolveFromHostname(hostname: string): Promise<string> {
    const host = hostname.split(":")[0].toLowerCase();
    const root = (process.env.ROOT_DOMAIN ?? "talvora.localhost").toLowerCase();
    const suffix = `.${root}`;
    if (!host.endsWith(suffix))
      throw new UnauthorizedException("A company subdomain is required");
    const slug = host.slice(0, -suffix.length);
    if (!slug || slug.includes("."))
      throw new UnauthorizedException("Invalid company subdomain");
    const company = await this.companies
      .findOne({ subdomain: slug, status: "ACTIVE" })
      .select("_id")
      .lean();
    if (!company) throw new UnauthorizedException("Company not found");
    return String(company._id);
  }

  assertObjectId(value: string) {
    if (!Types.ObjectId.isValid(value))
      throw new UnauthorizedException("Invalid tenant context");
    return value;
  }
}
