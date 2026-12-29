"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const jwt_1 = require("@nestjs/jwt");
const mongoose_2 = require("mongoose");
const crypto_1 = require("crypto");
const bcrypt = __importStar(require("bcryptjs"));
const company_schema_1 = require("../../companies/company.schema");
const user_schema_1 = require("../../users/user.schema");
const membership_schema_1 = require("../../memberships/membership.schema");
const refresh_session_schema_1 = require("./refresh-session.schema");
const hashToken = (token) => (0, crypto_1.createHash)("sha256").update(token).digest("hex");
let AuthService = class AuthService {
    companies;
    users;
    memberships;
    sessions;
    jwt;
    constructor(companies, users, memberships, sessions, jwt) {
        this.companies = companies;
        this.users = users;
        this.memberships = memberships;
        this.sessions = sessions;
        this.jwt = jwt;
    }
    async registerCompany(input) {
        const subdomain = input.subdomain.toLowerCase();
        if (["www", "api", "admin", "app", "mail"].includes(subdomain))
            throw new common_1.ConflictException("Reserved subdomain");
        if (await this.companies.exists({ subdomain }))
            throw new common_1.ConflictException("Subdomain is unavailable");
        if (await this.users.exists({ email: input.email.toLowerCase() }))
            throw new common_1.ConflictException("Email is already registered");
        const db = this.companies.db;
        const session = await db.startSession();
        try {
            let companyId = "";
            await session.withTransaction(async () => {
                const [company] = await this.companies.create([{ name: input.companyName, subdomain, status: "ACTIVE" }], { session });
                const [user] = await this.users.create([
                    {
                        name: input.name,
                        email: input.email.toLowerCase(),
                        passwordHash: await bcrypt.hash(input.password, 12),
                        status: "ACTIVE",
                    },
                ], { session });
                await this.memberships.create([
                    {
                        userId: user._id,
                        tenantId: company._id,
                        role: "COMPANY_ADMIN",
                        status: "ACTIVE",
                    },
                ], { session });
                companyId = String(company._id);
            });
            return { companyId, subdomain };
        }
        finally {
            await session.endSession();
        }
    }
    async login(tenantId, email, password) {
        const membership = await this.memberships
            .findOne({ tenantId, status: "ACTIVE" })
            .populate({
            path: "userId",
            match: { email: email.toLowerCase(), status: "ACTIVE" },
            select: "+passwordHash email name status",
        });
        const user = membership?.userId;
        if (!membership ||
            !user ||
            !(await bcrypt.compare(password, user.passwordHash)))
            throw new common_1.UnauthorizedException("Invalid credentials");
        return this.issueTokens(String(user._id), tenantId, String(membership._id), membership.role, undefined, user.email);
    }
    async refresh(rawToken, tenantId) {
        const oldHash = hashToken(rawToken);
        const current = await this.sessions.findOne({
            tokenHash: oldHash,
            tenantId,
        });
        if (!current || current.expiresAt < new Date())
            throw new common_1.UnauthorizedException("Invalid refresh token");
        if (current.revoked) {
            await this.sessions.updateMany({ familyId: current.familyId }, { revoked: true });
            throw new common_1.UnauthorizedException("Refresh token reuse detected");
        }
        const membership = await this.memberships.findOne({
            userId: current.userId,
            tenantId,
            status: "ACTIVE",
        });
        if (!membership)
            throw new common_1.UnauthorizedException("Membership is inactive");
        const user = await this.users.findById(current.userId).select("email status").lean();
        if (!user || user.status !== "ACTIVE")
            throw new common_1.UnauthorizedException("User is inactive");
        const tokens = await this.issueTokens(String(current.userId), tenantId, String(membership._id), membership.role, current.familyId, user.email);
        current.revoked = true;
        current.replacedByHash = hashToken(tokens.refreshToken);
        await current.save();
        return tokens;
    }
    async logout(rawToken) {
        if (rawToken)
            await this.sessions.updateOne({ tokenHash: hashToken(rawToken) }, { revoked: true });
    }
    async issueTokens(userId, tenantId, membershipId, role, familyId = (0, crypto_1.randomUUID)(), email) {
        const accessToken = await this.jwt.signAsync({
            sub: userId,
            tenantId,
            membershipId,
            role,
            email,
        });
        const refreshToken = (0, crypto_1.randomBytes)(48).toString("base64url");
        const expiresAt = new Date(Date.now() + Number(process.env.REFRESH_TOKEN_DAYS ?? 30) * 86400000);
        await this.sessions.create({
            userId: new mongoose_2.Types.ObjectId(userId),
            tenantId: new mongoose_2.Types.ObjectId(tenantId),
            tokenHash: hashToken(refreshToken),
            familyId,
            expiresAt,
        });
        return { accessToken, refreshToken };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(company_schema_1.Company.name)),
    __param(1, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __param(2, (0, mongoose_1.InjectModel)(membership_schema_1.Membership.name)),
    __param(3, (0, mongoose_1.InjectModel)(refresh_session_schema_1.RefreshSession.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        jwt_1.JwtService])
], AuthService);
