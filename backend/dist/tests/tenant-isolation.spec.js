"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tenant_repository_1 = require("../common/repositories/tenant.repository");
const mongoose_1 = require("mongoose");
describe('tenant repository isolation', () => {
    it('always adds tenantId to reads and cannot update another tenant', async () => {
        const model = { find: jest.fn().mockReturnValue({}), findOne: jest.fn().mockReturnValue({}), findOneAndUpdate: jest.fn().mockReturnValue({}) };
        const repo = new tenant_repository_1.TenantRepository(model);
        const tenantId = new mongoose_1.Types.ObjectId().toHexString();
        repo.find(tenantId, { tenantId: new mongoose_1.Types.ObjectId().toHexString() });
        expect(model.find).toHaveBeenCalledWith(expect.objectContaining({ tenantId: expect.any(mongoose_1.Types.ObjectId) }));
        repo.updateById(tenantId, new mongoose_1.Types.ObjectId().toHexString(), { tenantId: new mongoose_1.Types.ObjectId().toHexString() });
        expect(model.findOneAndUpdate).toHaveBeenCalledWith(expect.objectContaining({ tenantId: expect.any(mongoose_1.Types.ObjectId) }), expect.objectContaining({ $unset: { tenantId: 1 } }), expect.any(Object));
    });
});
