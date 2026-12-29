import { PERMISSIONS, roleHasPermission } from "../common/auth/roles";

describe("role permission matrix", () => {
  it("grants platform permissions only to SUPER_ADMIN", () => {
    expect(roleHasPermission("SUPER_ADMIN", PERMISSIONS.MANAGE_COMPANIES)).toBe(true);
    expect(roleHasPermission("COMPANY_ADMIN", PERMISSIONS.MANAGE_COMPANIES)).toBe(false);
    expect(roleHasPermission("EMPLOYEE", PERMISSIONS.VIEW_PLATFORM_BILLING)).toBe(false);
  });

  it("limits company mutations by role", () => {
    expect(roleHasPermission("COMPANY_ADMIN", PERMISSIONS.DELETE_EMPLOYEES)).toBe(true);
    expect(roleHasPermission("HR", PERMISSIONS.UPDATE_EMPLOYEES)).toBe(true);
    expect(roleHasPermission("HR", PERMISSIONS.DELETE_EMPLOYEES)).toBe(false);
    expect(roleHasPermission("MANAGER", PERMISSIONS.UPDATE_EMPLOYEES)).toBe(false);
    expect(roleHasPermission("EMPLOYEE", PERMISSIONS.CREATE_EMPLOYEES)).toBe(false);
  });

  it("grants employees only self-service permissions", () => {
    expect(roleHasPermission("EMPLOYEE", PERMISSIONS.READ_OWN_PROFILE)).toBe(true);
    expect(roleHasPermission("EMPLOYEE", PERMISSIONS.APPLY_FOR_LEAVE)).toBe(true);
    expect(roleHasPermission("EMPLOYEE", PERMISSIONS.MANAGE_HR_OPERATIONS)).toBe(false);
  });
});
