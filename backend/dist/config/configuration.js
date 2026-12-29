"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = () => ({
    port: Number(process.env.PORT ?? 3000),
    mongodbUri: process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017/talvora",
    jwtAccessSecret: process.env.JWT_ACCESS_SECRET ?? "7i5r4Vedq2vmORqTHZ5pAAMstSHnrkD5E8UOkSb38mw",
    jwtAccessTtl: process.env.JWT_ACCESS_TTL ?? "15m",
    cookieDomain: process.env.COOKIE_DOMAIN,
    frontendOrigin: process.env.FRONTEND_ORIGIN ?? "http://localhost:5173",
    rootDomain: process.env.ROOT_DOMAIN ?? "talvora.localhost",
    refreshTokenDays: Number(process.env.REFRESH_TOKEN_DAYS ?? 30),
});
