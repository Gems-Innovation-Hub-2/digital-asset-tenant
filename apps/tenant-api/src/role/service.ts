import { getCursorPagination, paginateCursor } from "@digital-asset/pagination";
import type { Tenant, TenantRole } from "@digital-asset/database";
import type {
  RoleCreateInput,
  RoleQueryParameters,
  RoleUpdateInput,
} from "./types";
import {
  createRole,
  deleteRole,
  findAllRoles,
  findRolesCursor,
  findRoleById,
  updateRole,
} from "./repository";

export const getRoles = async (
  params: RoleQueryParameters,
  tenantId: Tenant["id"],
) => {
  const { cursor, take } = getCursorPagination(params);
  const direction = params.direction || "next";
  const roles = await findRolesCursor(
    {
      ...params,
      take: take + 1,
    },
    tenantId,
  );

  const formattedRoles = roles.map((role) => {
    const { permissions, ...restRole } = role;
    return {
      ...restRole,
      totalPermissions: permissions.length,
    };
  });

  return paginateCursor({
    data: formattedRoles,
    take: take,
    cursor: cursor,
    direction: direction,
  });
};

export const getRole = async (
  roleId: TenantRole["id"],
  tenantId: Tenant["id"],
) => {
  const role = await findRoleById(roleId, tenantId);
  if (!role) return null;

  const { permissions, ...restRole } = role;
  const permissionsIds = permissions.map((p) => p.permission.id);

  return {
    ...restRole,
    permissionIds: permissionsIds,
  };
};

export const createNewRole = async (
  data: RoleCreateInput,
  tenantId: Tenant["id"],
) => {
  return createRole(data, tenantId);
};

export const updateExistingRole = (
  roleId: TenantRole["id"],
  data: RoleUpdateInput,
  tenantId: Tenant["id"],
) => {
  return updateRole(roleId, data, tenantId);
};

export const deleteExistingRole = (
  roleId: TenantRole["id"],
  tenantId: Tenant["id"],
) => {
  return deleteRole(roleId, tenantId);
};

export const getAllRoles = async (tenantId: Tenant["id"]) => {
  const roles = await findAllRoles(tenantId);
  const formattedRoles = roles.map((role) => ({
    label: role.name,
    value: role.id,
    permissions: role.permissions.map((p) => p.permissionId),
  }));

  return { data: formattedRoles };
};
