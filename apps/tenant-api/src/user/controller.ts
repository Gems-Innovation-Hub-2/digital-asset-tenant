import { Elysia } from "elysia";
import { z } from "zod";
import { removeUndefinedFields } from "@digital-asset/utils";
import { jwtPlugin, jwtSchema, validateJWT } from "@digital-asset/jwt";
import { paginationSchema } from "@digital-asset/pagination";
import { TenantUserStatus } from "@digital-asset/database";
import {
  createNewUser,
  deleteExistingUser,
  getUser,
  getUsers,
  updateExistingUser,
} from "./service";
import { attachmentSchema } from "../constant";

export const userController = new Elysia({
  name: "User",
  prefix: "/user",
  tags: ["User"],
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
            getUsers({ ...query, cursor: query.cursor ?? undefined }, tenantId),
          {
            query: paginationSchema.extend({
              name: z
                .string("User name must be a string")
                .max(100, "User name must be at most 100 characters")
                .optional(),
              email: z
                .email("User email must be a valid email address")
                .optional(),
              status: z.enum(TenantUserStatus).optional(),
            }),
            detail: {
              summary: "Get list of users",
            },
          },
        )
        .get("/:id", ({ params, tenantId }) => getUser(params.id, tenantId), {
          params: z.object(
            {
              id: z.uuidv7("User ID must be a valid UUID"),
            },
            "Missing parameters",
          ),
          detail: {
            summary: "Get user by ID",
          },
        })
        .post(
          "",
          ({ body, tenantId }) =>
            createNewUser(
              {
                ...removeUndefinedFields(body),
                name: body.name,
                email: body.email,
                status: body.status,
                role: body.role,
              },
              tenantId,
            ),
          {
            body: z.object(
              {
                name: z
                  .string("Name must be a string")
                  .nonempty("Name is required"),
                email: z.email("Invalid email address"),
                status: z.enum(TenantUserStatus),
                role: z.uuidv7("Role ID must be a valid UUID"),
                avatar: attachmentSchema.optional(),
              },
              "Payload is required",
            ),
            detail: {
              summary: "Create a new user",
            },
          },
        )
        .patch(
          "/:id",
          ({ params, body, tenantId }) =>
            updateExistingUser(
              params.id,
              removeUndefinedFields(body),
              tenantId,
            ),
          {
            params: z.object({
              id: z.uuidv7("User ID must be a valid UUID"),
            }),
            body: z.object({
              name: z
                .string("Name must be a string")
                .nonempty("Name is required")
                .optional(),
              email: z.email("Invalid email address").optional(),
              role: z.uuidv7("Role ID must be a valid UUID").optional(),
              status: z.enum(TenantUserStatus).optional(),
              avatar: attachmentSchema.optional(),
            }),
            detail: {
              summary: "Update existing user",
            },
          },
        )
        .delete(
          "/:id",
          ({ params, tenantId }) => deleteExistingUser(params.id, tenantId),
          {
            params: z.object({
              id: z.uuidv7("User ID must be a valid UUID"),
            }),
            detail: {
              summary: "Delete existing user",
            },
          },
        ),
  );
