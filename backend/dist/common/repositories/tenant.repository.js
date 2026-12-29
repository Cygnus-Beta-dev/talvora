"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TenantRepository = void 0;
const mongoose_1 = require("mongoose");
class TenantRepository {
    model;
    constructor(model) {
        this.model = model;
    }
    find(tenantId, filter = {}) {
        return this.model.find({
            ...filter,
            tenantId: new mongoose_1.Types.ObjectId(tenantId),
        });
    }
    findById(tenantId, id) {
        return this.model.findOne({
            _id: id,
            tenantId: new mongoose_1.Types.ObjectId(tenantId),
        });
    }
    create(tenantId, data) {
        return this.model.create({
            ...data,
            tenantId: new mongoose_1.Types.ObjectId(tenantId),
        });
    }
    updateById(tenantId, id, data) {
        return this.model.findOneAndUpdate({ _id: id, tenantId: new mongoose_1.Types.ObjectId(tenantId) }, { ...data, $unset: { tenantId: 1 } }, { new: true, runValidators: true });
    }
    deleteById(tenantId, id) {
        return this.model.deleteOne({
            _id: id,
            tenantId: new mongoose_1.Types.ObjectId(tenantId),
        });
    }
}
exports.TenantRepository = TenantRepository;
