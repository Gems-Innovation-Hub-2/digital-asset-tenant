import { Elysia } from "elysia";
import { z } from "zod";
import { removeUndefinedFields } from "@digital-asset/utils";
import { jwtPlugin, jwtSchema, validateJWT } from "@digital-asset/jwt";
import { paginationSchema } from "@digital-asset/pagination";
import {
  createNewRole,
  deleteExistingRole,
  getAllRoles,
  getRoles,
  getRole,
  updateExistingRole,
} from "./service";
import { TenantRoleStatus } from "@digital-asset/database";

export const roleController = new Elysia({
  name: "Role",
  prefix: "/role",
  tags: ["Role"],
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
            getRoles(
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
                .max(100, "Role name must be at most 100 characters")
                .optional(),
              status: z.enum(TenantRoleStatus).optional(),
            }),
            detail: {
              summary: "Get list of roles",
            },
          },
        )
        .get("/:id", ({ params, tenantId }) => getRole(params.id, tenantId), {
          params: z.object(
            {
              id: z.uuidv7("Role ID must be a valid UUID"),
            },
            "Missing parameters",
          ),
          detail: {
            summary: "Get role by ID",
          },
        })
        .get("/all", ({ tenantId }) => getAllRoles(tenantId), {
          detail: {
            summary: "Get all roles without pagination",
          },
        })
        .post(
          "",
          ({ body, tenantId }) =>
            createNewRole(
              {
                ...removeUndefinedFields(body),
                name: body.name,
                status: body.status,
                permissionIds: body.permissionIds,
                roleKey: body.roleKey,
              },
              tenantId,
            ),
          {
            body: z.object(
              {
                name: z
                  .string("Role name must be a string")
                  .nonempty("Role name is required")
                  .max(100, "Role name must be at most 100 characters"),
                description: z
                  .string("Description must be a string")
                  .nonempty("Description is required")
                  .max(250, "Description must be at most 250 characters")
                  .optional(),
                roleKey: z
                  .string("Role key must be a string")
                  .nonempty("Role key is required")
                  .max(100, "Role key must be at most 100 characters"),
                permissionIds: z.array(
                  z.uuidv7("Permission ID must be a valid UUID"),
                ),
                status: z.enum(TenantRoleStatus),
              },
              "Payload is required",
            ),
            detail: {
              summary: "Create a new role",
            },
          },
        )
        .patch(
          "/:id",
          ({ params, body, tenantId }) =>
            updateExistingRole(
              params.id,
              {
                ...removeUndefinedFields(body),
              },
              tenantId,
            ),
          {
            params: z.object({
              id: z.uuidv7("Role ID must be a valid UUID"),
            }),
            body: z.object(
              {
                name: z
                  .string("Role name must be a string")
                  .nonempty("Role name is required")
                  .max(100, "Role name must be at most 100 characters")
                  .optional(),
                description: z
                  .string("Description must be a string")
                  .nonempty("Description is required")
                  .max(250, "Description must be at most 250 characters")
                  .optional(),
                roleKey: z
                  .string("Role key must be a string")
                  .nonempty("Role key is required")
                  .max(100, "Role key must be at most 100 characters"),
                permissionIds: z
                  .array(z.uuidv7("Permission ID must be a valid UUID"))
                  .optional(),
                status: z.enum(TenantRoleStatus).optional(),
              },
              "Payload is required",
            ),
            detail: {
              summary: "Update existing role",
            },
          },
        )
        .delete(
          "",
          ({ tenantId, params }) => deleteExistingRole(params.id, tenantId),
          {
            params: z.object({
              id: z.uuidv7("Role ID must be a valid UUID"),
            }),
            detail: {
              summary: "Delete existing role",
            },
          },
        ),
  );
