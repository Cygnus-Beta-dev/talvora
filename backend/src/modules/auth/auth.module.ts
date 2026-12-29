import { Module } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { MongooseModule } from "@nestjs/mongoose";
import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.service";
import { AuthGuard } from "./auth.guard";
import { Company, CompanySchema } from "../../companies/company.schema";
import { User, UserSchema } from "../../users/user.schema";
import { Membership, MembershipSchema } from "../../memberships/membership.schema";
import { RefreshSession, RefreshSessionSchema } from "./refresh-session.schema";
@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_ACCESS_SECRET ?? "development-only-change-me",
      signOptions: { expiresIn: (process.env.JWT_ACCESS_TTL ?? "15m") as any },
    }),
    MongooseModule.forFeature([
      { name: Company.name, schema: CompanySchema },
      { name: User.name, schema: UserSchema },
      { name: Membership.name, schema: MembershipSchema },
      { name: RefreshSession.name, schema: RefreshSessionSchema },
    ]),
  ],
  controllers: [AuthController],
  providers: [AuthService, AuthGuard],
  exports: [AuthGuard],
})
export class AuthModule {}
