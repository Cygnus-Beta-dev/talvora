import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";
export type EmployeeDocument = HydratedDocument<Employee>;
@Schema({ timestamps: true })
export class Employee {
  @Prop({
    required: true,
    type: Types.ObjectId,
    immutable: true,
    ref: "Company",
  })
  tenantId!: Types.ObjectId;
  @Prop({ type: Types.ObjectId, ref: "User", immutable: true }) userId?: Types.ObjectId;
  @Prop({ type: Types.ObjectId, ref: "User" }) managerId?: Types.ObjectId;
  @Prop({ required: true, trim: true }) firstName!: string;
  @Prop({ required: true, trim: true }) lastName!: string;
  @Prop({ required: true, lowercase: true, trim: true }) email!: string;
  @Prop({ required: true, enum: ["ACTIVE", "TERMINATED"], default: "ACTIVE" })
  status!: string;
}
export const EmployeeSchema = SchemaFactory.createForClass(Employee);
EmployeeSchema.index({ tenantId: 1, email: 1 }, { unique: true });
