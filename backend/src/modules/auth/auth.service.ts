import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { JwtService } from "@nestjs/jwt";
import { Model, Types } from "mongoose";
import { randomBytes, createHash, randomUUID } from "crypto";
import * as bcrypt from "bcryptjs";
import { Company, CompanyDocument } from "../../companies/company.schema";
import { User, UserDocument } from "../../users/user.schema";
import {
  Membership,
  MembershipDocument,
} from "../../memberships/membership.schema";
import {
  RefreshSession,
  RefreshSessionDocument,
} from "./refresh-session.schema";

const hashToken = (token: string) =>
  createHash("sha256").update(token).digest("hex");

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(Company.name)
    private readonly companies: Model<CompanyDocument>,
    @InjectModel(User.name) private readonly users: Model<UserDocument>,
    @InjectModel(Membership.name)
    private readonly memberships: Model<MembershipDocument>,
    @InjectModel(RefreshSession.name)
    private readonly sessions: Model<RefreshSessionDocument>,
    private readonly jwt: JwtService,
  ) {}

  async registerCompany(input: {
    companyName: string;
    subdomain: string;
    name: string;
    email: string;
    password: string;
  }) {
    const subdomain = input.subdomain.toLowerCase();
    if (["www", "api", "admin", "app", "mail"].includes(subdomain))
      throw new ConflictException("Reserved subdomain");
    if (await this.companies.exists({ subdomain }))
      throw new ConflictException("Subdomain is unavailable");
    if (await this.users.exists({ email: input.email.toLowerCase() }))
      throw new ConflictException("Email is already registered");
    const db = this.companies.db;
    const session = await db.startSession();
    try {
      let companyId = "";
      await session.withTransaction(async () => {
        const [company] = await this.companies.create(
          [{ name: input.companyName, subdomain, status: "ACTIVE" }],
          { session },
        );
        const [user] = await this.users.create(
          [
            {
              name: input.name,
              email: input.email.toLowerCase(),
              passwordHash: await bcrypt.hash(input.password, 12),
              status: "ACTIVE",
            },
          ],
          { session },
        );
        await this.memberships.create(
          [
            {
              userId: user._id,
              tenantId: company._id,
              role: "COMPANY_ADMIN",
              status: "ACTIVE",
            },
          ],
          { session },
        );
        companyId = String(company._id);
      });
      return { companyId, subdomain };
    } finally {
      await session.endSession();
    }
  }

  async login(tenantId: string, email: string, password: string) {
    const membership = await this.memberships
      .findOne({ tenantId, status: "ACTIVE" })
      .populate({
        path: "userId",
        match: { email: email.toLowerCase(), status: "ACTIVE" },
        select: "+passwordHash email name status",
      });
    const user = membership?.userId as unknown as UserDocument | null;
    if (
      !membership ||
      !user ||
      !(await bcrypt.compare(password, user.passwordHash))
    )
      throw new UnauthorizedException("Invalid credentials");
    return this.issueTokens(
      String(user._id),
      tenantId,
      String(membership._id),
      membership.role,
      undefined,
      user.email,
    );
  }

  async refresh(rawToken: string, tenantId: string) {
    const oldHash = hashToken(rawToken);
    const current = await this.sessions.findOne({
      tokenHash: oldHash,
      tenantId,
    });
    if (!current || current.expiresAt < new Date())
      throw new UnauthorizedException("Invalid refresh token");
    if (current.revoked) {
      await this.sessions.updateMany(
        { familyId: current.familyId },
        { revoked: true },
      );
      throw new UnauthorizedException("Refresh token reuse detected");
    }
    const membership = await this.memberships.findOne({
      userId: current.userId,
      tenantId,
      status: "ACTIVE",
    });
    if (!membership) throw new UnauthorizedException("Membership is inactive");
    const user = await this.users.findById(current.userId).select("email status").lean();
    if (!user || user.status !== "ACTIVE") throw new UnauthorizedException("User is inactive");
    const tokens = await this.issueTokens(
      String(current.userId),
      tenantId,
      String(membership._id),
      membership.role,
      current.familyId,
      user.email,
    );
    current.revoked = true;
    current.replacedByHash = hashToken(tokens.refreshToken);
    await current.save();
    return tokens;
  }

  async logout(rawToken: string | undefined) {
    if (rawToken)
      await this.sessions.updateOne(
        { tokenHash: hashToken(rawToken) },
        { revoked: true },
      );
  }

  private async issueTokens(
    userId: string,
    tenantId: string,
    membershipId: string,
    role: string,
    familyId: string = randomUUID(),
    email?: string,
  ) {
    const accessToken = await this.jwt.signAsync({
      sub: userId,
      tenantId,
      membershipId,
      role,
      email,
    });
    const refreshToken = randomBytes(48).toString("base64url");
    const expiresAt = new Date(
      Date.now() + Number(process.env.REFRESH_TOKEN_DAYS ?? 30) * 86400000,
    );
    await this.sessions.create({
      userId: new Types.ObjectId(userId),
      tenantId: new Types.ObjectId(tenantId),
      tokenHash: hashToken(refreshToken),
      familyId,
      expiresAt,
    });
    return { accessToken, refreshToken };
  }
}
