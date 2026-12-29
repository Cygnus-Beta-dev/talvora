import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";
export type MembershipDocument = HydratedDocument<Membership>;
@Schema({ timestamps: true })
export class Membership {
  @Prop({ required: true, type: Types.ObjectId, ref: "User" })
  userId!: Types.ObjectId;
  @Prop({ required: true, type: Types.ObjectId, ref: "Company" })
  tenantId!: Types.ObjectId;
  @Prop({
    required: true,
    enum: ["COMPANY_ADMIN", "HR", "MANAGER", "EMPLOYEE"],
  })
  role!: string;
  @Prop({ default: "ACTIVE", enum: ["ACTIVE", "SUSPENDED"] }) status!: string;
}
export const MembershipSchema = SchemaFactory.createForClass(Membership);
MembershipSchema.index({ userId: 1, tenantId: 1 }, { unique: true });
MembershipSchema.index({ tenantId: 1, role: 1 });
