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
exports.TenantService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const company_schema_1 = require("../../companies/company.schema");
let TenantService = class TenantService {
    companies;
    constructor(companies) {
        this.companies = companies;
    }
    async resolveFromHostname(hostname) {
        const host = hostname.split(":")[0].toLowerCase();
        const root = (process.env.ROOT_DOMAIN ?? "talvora.localhost").toLowerCase();
        const suffix = `.${root}`;
        if (!host.endsWith(suffix))
            throw new common_1.UnauthorizedException("A company subdomain is required");
        const slug = host.slice(0, -suffix.length);
        if (!slug || slug.includes("."))
            throw new common_1.UnauthorizedException("Invalid company subdomain");
        const company = await this.companies
            .findOne({ subdomain: slug, status: "ACTIVE" })
            .select("_id")
            .lean();
        if (!company)
            throw new common_1.UnauthorizedException("Company not found");
        return String(company._id);
    }
    assertObjectId(value) {
        if (!mongoose_2.Types.ObjectId.isValid(value))
            throw new common_1.UnauthorizedException("Invalid tenant context");
        return value;
    }
};
exports.TenantService = TenantService;
exports.TenantService = TenantService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(company_schema_1.Company.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], TenantService);
