"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const roles_1 = require("../common/auth/roles");
describe("role permission matrix", () => {
    it("grants platform permissions only to SUPER_ADMIN", () => {
        expect((0, roles_1.roleHasPermission)("SUPER_ADMIN", roles_1.PERMISSIONS.MANAGE_COMPANIES)).toBe(true);
        expect((0, roles_1.roleHasPermission)("COMPANY_ADMIN", roles_1.PERMISSIONS.MANAGE_COMPANIES)).toBe(false);
        expect((0, roles_1.roleHasPermission)("EMPLOYEE", roles_1.PERMISSIONS.VIEW_PLATFORM_BILLING)).toBe(false);
    });
    it("limits company mutations by role", () => {
        expect((0, roles_1.roleHasPermission)("COMPANY_ADMIN", roles_1.PERMISSIONS.DELETE_EMPLOYEES)).toBe(true);
        expect((0, roles_1.roleHasPermission)("HR", roles_1.PERMISSIONS.UPDATE_EMPLOYEES)).toBe(true);
        expect((0, roles_1.roleHasPermission)("HR", roles_1.PERMISSIONS.DELETE_EMPLOYEES)).toBe(false);
        expect((0, roles_1.roleHasPermission)("MANAGER", roles_1.PERMISSIONS.UPDATE_EMPLOYEES)).toBe(false);
        expect((0, roles_1.roleHasPermission)("EMPLOYEE", roles_1.PERMISSIONS.CREATE_EMPLOYEES)).toBe(false);
    });
    it("grants employees only self-service permissions", () => {
        expect((0, roles_1.roleHasPermission)("EMPLOYEE", roles_1.PERMISSIONS.READ_OWN_PROFILE)).toBe(true);
        expect((0, roles_1.roleHasPermission)("EMPLOYEE", roles_1.PERMISSIONS.APPLY_FOR_LEAVE)).toBe(true);
        expect((0, roles_1.roleHasPermission)("EMPLOYEE", roles_1.PERMISSIONS.MANAGE_HR_OPERATIONS)).toBe(false);
    });
});
