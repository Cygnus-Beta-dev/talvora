import { Body, Controller, Post, Req, Res, UseGuards } from "@nestjs/common";
import type { FastifyReply } from "fastify";
import Joi from "joi";
import { AuthService } from "./auth.service";
import { JoiValidationPipe } from "../../common/validation/joi-validation.pipe";
import type { TenantRequest } from "../../common/types/request-context";
const cookieOptions = (secure: boolean) => ({
  httpOnly: true,
  secure,
  sameSite: "lax" as const,
  path: "/api/v1/auth",
});
const registrationSchema = Joi.object({
  companyName: Joi.string().trim().min(2).max(120).required(),
  subdomain: Joi.string()
    .pattern(/^[a-z0-9](?:[a-z0-9-]{1,61}[a-z0-9])?$/)
    .required(),
  name: Joi.string().trim().min(2).max(120).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(12).max(128).required(),
});
const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});
@Controller("auth")
export class AuthController {
  constructor(private readonly auth: AuthService) {}
  @Post("register-company") register(
    @Body(new JoiValidationPipe(registrationSchema)) body: any,
  ) {
    return this.auth.registerCompany(body);
  }
  @Post("login") async login(
    @Req() req: TenantRequest,
    @Body(new JoiValidationPipe(loginSchema)) body: any,
    @Res({ passthrough: true }) res: FastifyReply,
  ) {
    const tokens = await this.auth.login(
      req.tenantId!,
      body.email,
      body.password,
    );
    res.setCookie(
      "refreshToken",
      tokens.refreshToken,
      cookieOptions(process.env.NODE_ENV === "production"),
    );
    return { accessToken: tokens.accessToken };
  }
  @Post("refresh") async refresh(
    @Req() req: TenantRequest,
    @Res({ passthrough: true }) res: FastifyReply,
  ) {
    const tokens = await this.auth.refresh(
      req.cookies?.refreshToken ?? "",
      req.tenantId!,
    );
    res.setCookie(
      "refreshToken",
      tokens.refreshToken,
      cookieOptions(process.env.NODE_ENV === "production"),
    );
    return { accessToken: tokens.accessToken };
  }
  @Post("logout") async logout(
    @Req() req: TenantRequest,
    @Res({ passthrough: true }) res: FastifyReply,
  ) {
    await this.auth.logout(req.cookies?.refreshToken);
    res.clearCookie(
      "refreshToken",
      cookieOptions(process.env.NODE_ENV === "production"),
    );
    return { success: true };
  }
}
