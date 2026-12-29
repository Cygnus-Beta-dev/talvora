"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const platform_fastify_1 = require("@nestjs/platform-fastify");
const cookie_1 = __importDefault(require("@fastify/cookie"));
const helmet_1 = __importDefault(require("@fastify/helmet"));
const rate_limit_1 = __importDefault(require("@fastify/rate-limit"));
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule, new platform_fastify_1.FastifyAdapter({ trustProxy: true }));
    await app.register(cookie_1.default);
    await app.register(helmet_1.default);
    await app.register(rate_limit_1.default, { max: 100, timeWindow: "1 minute" });
    app.setGlobalPrefix("api");
    app.enableCors({
        origin: process.env.FRONTEND_ORIGIN ?? "http://localhost:5173",
        credentials: true,
    });
    app.enableVersioning({
        type: common_1.VersioningType.URI,
        defaultVersion: "1",
    });
    await app.listen(Number(process.env.PORT ?? 3000), "0.0.0.0");
}
bootstrap();
