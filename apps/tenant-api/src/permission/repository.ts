import { prisma, type Entity, type Tenant } from "@digital-asset/database";
import type {
  EntityCreateInput,
  EntityQueryParameters,
  EntityUpdateInput,
} from "./types";

interface FindEntityCursorParams extends Omit<EntityQueryParameters, "limit"> {
  take: number;
}

export const findEntitiesCursor = async (
  data: FindEntityCursorParams,
  tenantId: Tenant["id"],
) => {
  const { take, cursor, direction = "next", name, status } = data;

  return prisma.entity.findMany({
    take: direction === "prev" ? -take : take,
    skip: cursor ? 1 : 0,
    ...(cursor ? { cursor: { id: cursor } } : {}),
    where: {
      deletedAt: null,
      tenantId,
      ...(name ? { name: { contains: name, mode: "insensitive" } } : {}),
      ...(status ? { status } : {}),
    },
    orderBy: {
      id: "desc",
    },
    select: {
      id: true,
      status: true,
      name: true,
      updatedAt: true,
      createdAt: true,
      logo: true,
    },
  });
};

export const findEntityById = (
  entityId: Entity["id"],
  tenantId: Tenant["id"],
) =>
  prisma.entity.findFirst({
    where: { id: entityId, deletedAt: null, tenantId },
    select: {
      description: true,
      id: true,
      name: true,
      entityKey: true,
      logo: true,
      status: true,
      tenantId: true,
    },
  });

export const createEntity = async (
  data: EntityCreateInput,
  tenantId: Tenant["id"],
) => {
  const { logo, ...rest } = data;

  return prisma.$transaction(async (tx) => {
    let logoConnect;

    if (logo) {
      const attachment = await tx.attachment.create({
        data: {
          id: Bun.randomUUIDv7(),
          fileKey: logo.fileKey,
          isPublic: logo.isPublic,
          mimeType: logo.mimeType,
          fileName: logo.fileName,
          fileSize: logo.fileSize,
        },
      });

      logoConnect = {
        logo: {
          connect: { id: attachment.id },
        },
      };
    }

    const entity = await tx.entity.create({
      data: {
        id: Bun.randomUUIDv7(),
        ...rest,
        tenant: {
          connect: { id: tenantId },
        },
        ...logoConnect,
      },
    });

    return entity;
  });
};

export const updateEntity = async (
  id: Entity["id"],
  data: EntityUpdateInput,
  tenantId: Tenant["id"],
) => {
  const { logo, ...rest } = data;

  return prisma.$transaction(async (tx) => {
    let logoConnect;

    if (logo) {
      const attachment = await tx.attachment.create({
        data: {
          id: Bun.randomUUIDv7(),
          fileKey: logo.fileKey,
          isPublic: logo.isPublic,
          mimeType: logo.mimeType,
          fileName: logo.fileName,
          fileSize: logo.fileSize,
        },
      });

      logoConnect = {
        logo: {
          connect: { id: attachment.id },
        },
      };
    }

    const entity = await tx.entity.update({
      where: {
        id,
        deletedAt: null,
        tenantId: tenantId,
      },
      data: {
        ...rest,
        ...logoConnect,
      },
    });

    return entity;
  });
};

export const deleteEntity = (entityId: Entity["id"], tenantId: Tenant["id"]) =>
  prisma.entity.updateMany({
    where: {
      id: entityId,
      deletedAt: null,
      tenantId: tenantId,
    },
    data: {
      deletedAt: new Date(),
    },
  });

export const findAllEntities = (tenantId: Tenant["id"]) => {
  return prisma.entity.findMany({
    where: {
      deletedAt: null,
      tenantId: tenantId,
    },
    select: {
      id: true,
      name: true,
      logo: true,
    },
  });
};
