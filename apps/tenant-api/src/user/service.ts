import { getCursorPagination, paginateCursor } from "@digital-asset/pagination";
import type { Tenant, User } from "@digital-asset/database";
import { status } from "elysia";
import { addEmailJob } from "@digital-asset/queue";
import { EMAIL_TYPE } from "@digital-asset/constant";
import {
  createUser,
  deleteUser,
  findUserById,
  findUsersCursor,
  updateUser,
  createToken,
} from "./repository";
import type {
  UserCreateInput,
  UserQueryParams,
  UserUpdateInput,
} from "./types";

const ACCEPT_INVITATION_URL = Bun.env["ACCEPT_INVITATION_URL"] ?? "";
const INVITATION_EXPIRATION = Number(Bun.env["INVITATION_EXPIRATION"] ?? "");

export const getUsers = async (
  params: UserQueryParams,
  tenantId: Tenant["id"],
) => {
  const { cursor, take } = getCursorPagination(params);
  const direction = params.direction || "next";
  const users = await findUsersCursor({ ...params, take: take + 1, tenantId });

  return paginateCursor({
    data: users,
    take: take,
    cursor: cursor,
    direction: direction,
  });
};

export const getUser = (userId: User["id"], tenantId: Tenant["id"]) => {
  return findUserById(userId, tenantId);
};

export const createNewUser = async (
  data: UserCreateInput,
  tenantId: string,
) => {
  try {
    const user = await createUser(data, tenantId);
    const token = Bun.randomUUIDv7();
    const link = `${ACCEPT_INVITATION_URL}${token}`;

    await createToken(user.id, token, "INVITE", INVITATION_EXPIRATION);
    await addEmailJob(EMAIL_TYPE.INVITED, {
      to: user.email,
      data: {
        name: user.name,
        activateURL: link,
      },
    }).catch((err: unknown) => {
      console.error("Failed to send invitation email:", err);
    });
  } catch (error) {
    console.error("Failed to create user:", error);
    return status(500, { message: "Failed to create user." });
  }

  return status(201, { message: "User created successfully." });
};

export const updateExistingUser = async (
  userId: User["id"],
  data: UserUpdateInput,
  tenantId: Tenant["id"],
) => {
  const record = await findUserById(userId, tenantId);

  if (!record) {
    return status(404);
  }

  return await updateUser(userId, data, tenantId);
};

export const deleteExistingUser = async (
  userId: User["id"],
  tenantId: Tenant["id"],
) => {
  return deleteUser(userId, tenantId);
};
