import { getCursorPagination, paginateCursor } from "@digital-asset/pagination";
import { type Entity, type Tenant } from "@digital-asset/database";
import type {
  EntityCreateInput,
  EntityQueryParameters,
  EntityUpdateInput,
} from "./types";
import {
  createEntity,
  deleteEntity,
  findAllEntities,
  findEntityById,
  findEntitiesCursor,
  updateEntity,
} from "./repository";
import { getPublicURL } from "../utils";
import { ElysiaCustomStatusResponse, status } from "elysia";

export const getEntities = async (
  params: EntityQueryParameters,
  tenantId: Tenant["id"],
) => {
  const { cursor, take } = getCursorPagination(params);
  const direction = params.direction || "next";
  const data = await findEntitiesCursor(
    {
      ...params,
      take: take + 1,
    },
    tenantId,
  );

  const formattedEntities = data.map((entity) => {
    const { logo, ...restData } = entity;
    return {
      ...restData,
      logo: logo ? getPublicURL(logo.fileKey) : null,
    };
  });

  return paginateCursor({
    data: formattedEntities,
    take: take,
    cursor: cursor,
    direction: direction,
  });
};

const getEntityRecord = async (
  entityId: Entity["id"],
  tenantId: Tenant["id"],
) => {
  const record = await findEntityById(entityId, tenantId);

  if (!record) {
    return status(404);
  }

  return record;
};

export const getEntity = async (
  entityId: Entity["id"],
  tenantId: Tenant["id"],
) => {
  const entity = await getEntityRecord(entityId, tenantId);

  if (entity instanceof ElysiaCustomStatusResponse) {
    return entity;
  }

  const { logo, ...restData } = entity;

  return {
    ...restData,
    logo: logo
      ? {
          fileName: logo.fileName,
          fileSize: logo.fileSize,
          mimeType: logo.mimeType,
          url: getPublicURL(logo.fileKey),
        }
      : null,
  };
};

export const createNewEntity = async (
  data: EntityCreateInput,
  tenantId: Tenant["id"],
) => createEntity(data, tenantId);

export const updateExistingEntity = async (
  entityId: Entity["id"],
  data: EntityUpdateInput,
  tenantId: Tenant["id"],
) => {
  const entity = await getEntityRecord(entityId, tenantId);

  if (entity instanceof ElysiaCustomStatusResponse) {
    return entity;
  }

  return updateEntity(entityId, data, tenantId);
};

export const deleteExistingEntity = async (
  entityId: Entity["id"],
  tenantId: Tenant["id"],
) => {
  const entity = await getEntityRecord(entityId, tenantId);

  if (entity instanceof ElysiaCustomStatusResponse) {
    return entity;
  }

  return deleteEntity(entityId, tenantId);
};

export const getAllEntities = async (tenantId: Tenant["id"]) => {
  const entities = await findAllEntities(tenantId);
  const formattedEntities = entities.map((entity) => ({
    label: entity.name,
    value: entity.id,
    logo: entity.logo ? getPublicURL(entity.logo.fileKey) : null,
  }));

  return { data: formattedEntities };
};
