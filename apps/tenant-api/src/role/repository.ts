import { prisma, type Tenant, type TenantRole } from "@digital-asset/database";
import type {
  RoleCreateInput,
  RoleQueryParameters,
  RoleUpdateInput,
} from "./types";

interface FindRolesCursorParams extends Omit<RoleQueryParameters, "limit"> {
  take: number;
}

export const findRolesCursor = (
  data: FindRolesCursorParams,
  tenantId: Tenant["id"],
) => {
  const { take, cursor, direction = "next", name, status } = data;

  return prisma.tenantRole.findMany({
    take: direction === "prev" ? -take : take,
    skip: cursor ? 1 : 0,
    ...(cursor ? { cursor: { id: cursor } } : {}),
    where: {
      deletedAt: null,
      tenant: { id: tenantId },
      ...(name ? { name: { contains: name, mode: "insensitive" } } : {}),
      ...(status ? { status: { equals: status } } : {}),
    },
    orderBy: {
      id: "desc",
    },
    select: {
      id: true,
      name: true,
      status: true,
      createdAt: true,
      updatedAt: true,
      permissions: {
        where: { deletedAt: null },
        select: { permissionId: true },
      },
    },
  });
};

export const findRoleById = async (
  roleId: TenantRole["id"],
  tenantId: Tenant["id"],
) =>
  prisma.tenantRole.findFirst({
    where: { id: roleId, deletedAt: null, tenantId },
    select: {
      id: true,
      name: true,
      description: true,
      status: true,
      tenantId: true,
      permissions: {
        where: { deletedAt: null },
        select: {
          permission: {
            select: {
              id: true,
            },
          },
        },
      },
    },
  });

export const createRole = async (
  data: RoleCreateInput,
  tenantId: Tenant["id"],
) => {
  const { permissionIds, ...restData } = data;

  return prisma.tenantRole.create({
    data: {
      id: Bun.randomUUIDv7(),
      ...restData,
      tenant: { connect: { id: tenantId } },
      permissions: {
        create: permissionIds.map((permissionId) => ({
          permission: { connect: { id: permissionId } },
        })),
      },
    },
  });
};

export const updateRole = async (
  roleId: TenantRole["id"],
  data: RoleUpdateInput,
  tenantId: Tenant["id"],
) => {
  const { permissionIds = [], ...restData } = data;

  return prisma.$transaction(async (tx) => {
    const updatedRole = await tx.tenantRole.update({
      where: { id: roleId },
      data: {
        ...restData,
        ...(tenantId ? { tenant: { connect: { id: tenantId } } } : {}),
      },
    });

    const existingPermissions = await tx.tenantRolePermission.findMany({
      where: { roleId: roleId, deletedAt: null },
      select: { permissionId: true },
    });

    const existingIds = new Set(existingPermissions.map((p) => p.permissionId));

    const toAdd = permissionIds.filter((pid) => !existingIds.has(pid));
    const toRemove = Array.from(existingIds).filter(
      (pid) => !permissionIds.includes(pid),
    );

    if (toRemove.length > 0) {
      await tx.tenantRolePermission.updateMany({
        where: {
          roleId: roleId,
          permissionId: { in: toRemove },
          deletedAt: null,
        },
        data: { deletedAt: new Date() },
      });
    }

    if (toAdd.length > 0) {
      await tx.tenantRolePermission.createMany({
        data: toAdd.map((permissionId) => ({
          roleId: roleId,
          permissionId,
        })),
      });
    }

    return updatedRole;
  });
};

export const deleteRole = async (
  roleId: TenantRole["id"],
  tenantId: Tenant["id"],
) =>
  prisma.tenantRole.update({
    where: {
      id: roleId,
      deletedAt: null,
      tenantId,
    },
    data: {
      deletedAt: new Date(),
    },
  });

export const findAllRoles = async (tenantId: Tenant["id"]) => {
  return prisma.tenantRole.findMany({
    where: { deletedAt: null, tenant: { id: tenantId } },
    select: {
      id: true,
      name: true,
      permissions: {
        where: { deletedAt: null },
        select: { permissionId: true },
      },
    },
  });
};
