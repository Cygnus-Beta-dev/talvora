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
exports.AuthController = void 0;
const common_1 = require("@nestjs/common");
const joi_1 = __importDefault(require("joi"));
const auth_service_1 = require("./auth.service");
const joi_validation_pipe_1 = require("../../common/validation/joi-validation.pipe");
const cookieOptions = (secure) => ({
    httpOnly: true,
    secure,
    sameSite: "lax",
    path: "/api/v1/auth",
});
const registrationSchema = joi_1.default.object({
    companyName: joi_1.default.string().trim().min(2).max(120).required(),
    subdomain: joi_1.default.string()
        .pattern(/^[a-z0-9](?:[a-z0-9-]{1,61}[a-z0-9])?$/)
        .required(),
    name: joi_1.default.string().trim().min(2).max(120).required(),
    email: joi_1.default.string().email().required(),
    password: joi_1.default.string().min(12).max(128).required(),
});
const loginSchema = joi_1.default.object({
    email: joi_1.default.string().email().required(),
    password: joi_1.default.string().required(),
});
let AuthController = class AuthController {
    auth;
    constructor(auth) {
        this.auth = auth;
    }
    register(body) {
        return this.auth.registerCompany(body);
    }
    async login(req, body, res) {
        const tokens = await this.auth.login(req.tenantId, body.email, body.password);
        res.setCookie("refreshToken", tokens.refreshToken, cookieOptions(process.env.NODE_ENV === "production"));
        return { accessToken: tokens.accessToken };
    }
    async refresh(req, res) {
        const tokens = await this.auth.refresh(req.cookies?.refreshToken ?? "", req.tenantId);
        res.setCookie("refreshToken", tokens.refreshToken, cookieOptions(process.env.NODE_ENV === "production"));
        return { accessToken: tokens.accessToken };
    }
    async logout(req, res) {
        await this.auth.logout(req.cookies?.refreshToken);
        res.clearCookie("refreshToken", cookieOptions(process.env.NODE_ENV === "production"));
        return { success: true };
    }
};
exports.AuthController = AuthController;
__decorate([
    (0, common_1.Post)("register-company"),
    __param(0, (0, common_1.Body)(new joi_validation_pipe_1.JoiValidationPipe(registrationSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "register", null);
__decorate([
    (0, common_1.Post)("login"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)(new joi_validation_pipe_1.JoiValidationPipe(loginSchema))),
    __param(2, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "login", null);
__decorate([
    (0, common_1.Post)("refresh"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "refresh", null);
__decorate([
    (0, common_1.Post)("logout"),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "logout", null);
exports.AuthController = AuthController = __decorate([
    (0, common_1.Controller)("auth"),
    __metadata("design:paramtypes", [auth_service_1.AuthService])
], AuthController);
