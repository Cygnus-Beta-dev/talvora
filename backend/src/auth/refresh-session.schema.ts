import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";
export type RefreshSessionDocument = HydratedDocument<RefreshSession>;
@Schema({ timestamps: true })
export class RefreshSession {
  @Prop({ required: true, type: Types.ObjectId, ref: "User" })
  userId!: Types.ObjectId;
  @Prop({ required: true, type: Types.ObjectId, ref: "Company" })
  tenantId!: Types.ObjectId;
  @Prop({ required: true, unique: true }) tokenHash!: string;
  @Prop({ required: true }) familyId!: string;
  @Prop({ required: true }) expiresAt!: Date;
  @Prop({ default: false }) revoked!: boolean;
  @Prop() replacedByHash?: string;
}
export const RefreshSessionSchema =
  SchemaFactory.createForClass(RefreshSession);
RefreshSessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });
RefreshSessionSchema.index({ userId: 1, tenantId: 1, familyId: 1 });
