import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type CompanyDocument = HydratedDocument<Company>;
@Schema({ timestamps: true })
export class Company {
  @Prop({ required: true, trim: true }) name!: string;
  @Prop({
    required: true,
    unique: true,
    lowercase: true,
    match: /^[a-z0-9](?:[a-z0-9-]{1,61}[a-z0-9])?$/,
  })
  subdomain!: string;
  @Prop({ required: true, enum: ["ACTIVE", "SUSPENDED", "PENDING"] })
  status!: string;
}
export const CompanySchema = SchemaFactory.createForClass(Company);
