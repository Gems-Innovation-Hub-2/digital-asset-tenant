import { Elysia } from "elysia";
import { z } from "zod";
import { removeUndefinedFields } from "@digital-asset/utils";
import { jwtPlugin, jwtSchema, validateJWT } from "@digital-asset/jwt";
import { paginationSchema } from "@digital-asset/pagination";
import { EntityStatus } from "@digital-asset/database";
import {
  getEntities,
  getEntity,
  getAllEntities,
  createNewEntity,
  updateExistingEntity,
  deleteExistingEntity,
} from "./service";
import { attachmentSchema } from "../constant";

export const entityController = new Elysia({
  name: "Entity",
  prefix: "/entity",
  tags: ["Entity"],
})
  .use(jwtPlugin)
  .guard(
    {
      cookie: jwtSchema,
      beforeHandle: validateJWT({
        requireContextId: true,
      }),
    },
    (app) =>
      app
        .derive(({ store }) => ({
          tenantId: store.contextId,
        }))
        .get(
          "",
          ({ query, tenantId }) =>
            getEntities(
              {
                ...removeUndefinedFields(query),
                cursor: query.cursor ?? undefined,
              },
              tenantId,
            ),
          {
            query: paginationSchema.extend({
              name: z
                .string()
                .max(100, "Entity name must be at most 100 characters")
                .optional(),
              status: z.enum(EntityStatus).optional(),
            }),
            detail: {
              summary: "Get list of entities",
            },
          },
        )
        .get("/:id", ({ params, tenantId }) => getEntity(params.id, tenantId), {
          params: z.object(
            {
              id: z.uuidv7("Entity ID must be a valid UUID"),
            },
            "Missing parameters",
          ),
          detail: {
            summary: "Get entity by ID",
          },
        })
        .get("/all", ({ tenantId }) => getAllEntities(tenantId), {
          detail: {
            summary: "Get all entities without pagination",
          },
        })
        .post(
          "",
          ({ body, tenantId }) =>
            createNewEntity(
              {
                ...body,
                description: body.description ?? null,
              },
              tenantId,
            ),
          {
            body: z.object(
              {
                name: z
                  .string("Name must be a string")
                  .nonempty("Name is required")
                  .max(100, "Name must be at most 100 characters"),
                entityKey: z
                  .string("Key must be a string")
                  .nonempty("Key is required")
                  .max(50, "Key must be at most 50 characters"),
                status: z.enum(EntityStatus),
                description: z
                  .string("Description must be a string")
                  .max(250, "Description must be at most 250 characters")
                  .optional(),
                logo: attachmentSchema,
              },
              "Payload is required",
            ),
            detail: {
              summary: "Create a new entity",
            },
          },
        )
        .patch(
          "/:id",
          ({ params, body, tenantId }) =>
            updateExistingEntity(
              params.id,
              removeUndefinedFields(body),
              tenantId,
            ),
          {
            params: z.object({
              id: z.uuidv7("Entity ID must be a valid UUID"),
            }),
            body: z
              .object({
                name: z
                  .string("Name must be a string")
                  .nonempty("Name is required")
                  .max(100, "Name must be at most 100 characters")
                  .optional(),
                entityKey: z
                  .string("Key must be a string")
                  .nonempty("Key is required")
                  .max(50, "Key must be at most 50 characters")
                  .optional(),
                status: z.enum(EntityStatus).optional(),
                description: z
                  .string("Description must be a string")
                  .max(250, "Description must be at most 250 characters")
                  .optional(),
                logo: attachmentSchema.nullable().optional(),
              })
              .transform(removeUndefinedFields),
            detail: {
              summary: "Update existing entity",
            },
          },
        )
        .delete(
          "",
          ({ params, tenantId }) => deleteExistingEntity(params.id, tenantId),
          {
            params: z.object(
              {
                id: z.uuidv7("Entity ID must be a valid UUID"),
              },
              "Payload is required",
            ),
            detail: {
              summary: "Delete existing entity",
            },
          },
        ),
  );
