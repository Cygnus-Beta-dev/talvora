import { Model, FilterQuery, UpdateQuery, Types } from "mongoose";
export class TenantRepository<T extends { tenantId: Types.ObjectId }> {
  constructor(private readonly model: Model<T>) {}
  find(tenantId: string, filter: FilterQuery<T> = {}) {
    return this.model.find({
      ...filter,
      tenantId: new Types.ObjectId(tenantId),
    });
  }
  findById(tenantId: string, id: string) {
    return this.model.findOne({
      _id: id,
      tenantId: new Types.ObjectId(tenantId),
    });
  }
  create(tenantId: string, data: Omit<Partial<T>, "tenantId">) {
    return this.model.create({
      ...data,
      tenantId: new Types.ObjectId(tenantId),
    });
  }
  updateById(tenantId: string, id: string, data: UpdateQuery<T>) {
    return this.model.findOneAndUpdate(
      { _id: id, tenantId: new Types.ObjectId(tenantId) },
      { ...data, $unset: { tenantId: 1 } },
      { new: true, runValidators: true },
    );
  }
  deleteById(tenantId: string, id: string) {
    return this.model.deleteOne({
      _id: id,
      tenantId: new Types.ObjectId(tenantId),
    });
  }
}
