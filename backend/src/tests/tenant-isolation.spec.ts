import { TenantRepository } from '../common/repositories/tenant.repository';
import { Types } from 'mongoose';
describe('tenant repository isolation', () => {
  it('always adds tenantId to reads and cannot update another tenant', async () => {
    const model = { find: jest.fn().mockReturnValue({}), findOne: jest.fn().mockReturnValue({}), findOneAndUpdate: jest.fn().mockReturnValue({}) } as any;
    const repo = new TenantRepository(model);
    const tenantId = new Types.ObjectId().toHexString();
    repo.find(tenantId, { tenantId: new Types.ObjectId().toHexString() } as any);
    expect(model.find).toHaveBeenCalledWith(expect.objectContaining({ tenantId: expect.any(Types.ObjectId) }));
    repo.updateById(tenantId, new Types.ObjectId().toHexString(), { tenantId: new Types.ObjectId().toHexString() } as any);
    expect(model.findOneAndUpdate).toHaveBeenCalledWith(expect.objectContaining({ tenantId: expect.any(Types.ObjectId) }), expect.objectContaining({ $unset: { tenantId: 1 } }), expect.any(Object));
  });
});
