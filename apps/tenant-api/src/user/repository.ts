import {
  prisma,
  type Tenant,
  type User,
  type UserTokenType,
} from "@digital-asset/database";
import type {
  UserCreateInput,
  UserQueryParams,
  UserUpdateInput,
} from "./types";

interface FindUsersCursorParams extends Omit<UserQueryParams, "limit"> {
  take: number;
  tenantId: Tenant["id"];
}

export const findUsersCursor = async (data: FindUsersCursorParams) => {
  const {
    take,
    cursor,
    direction = "next",
    email,
    name,
    status,
    tenantId,
  } = data;

  return prisma.user.findMany({
    take: direction === "prev" ? -take : take,
    skip: cursor ? 1 : 0,
    ...(cursor ? { cursor: { id: cursor } } : {}),
    where: {
      deletedAt: null,
      ...(email ? { email: { contains: email, mode: "insensitive" } } : {}),
      ...(name ? { name: { contains: name, mode: "insensitive" } } : {}),
      ...(status ? { status: { equals: status } } : {}),
      tenantUsers: {
        some: {
          tenantId,
          deletedAt: null,
        },
      },
    },
    orderBy: {
      id: "desc",
    },
    select: {
      id: true,
      name: true,
      email: true,
      status: true,
      createdAt: true,
      updatedAt: true,
      tenantUsers: {
        where: {
          tenantId,
          deletedAt: null,
        },
        select: {
          id: true,
          status: true,
          role: {
            select: {
              id: true,
              name: true,
              roleKey: true,
              permissions: {
                where: { deletedAt: null },
                select: {
                  id: true,
                  permissionId: true,
                },
              },
            },
          },
        },
      },
    },
  });
};

export const findUserById = async (id: User["id"], tenantId: Tenant["id"]) => {
  return prisma.tenantUser.findFirst({
    where: { userId: id, tenantId, deletedAt: null },
  });
};

export const createUser = async (data: UserCreateInput, tenantId: string) => {
  const { avatar, ...rest } = data;
  return prisma.$transaction(async (tx) => {
    let avatarConnect;

    if (avatar) {
      const attachment = await tx.attachment.create({
        data: {
          id: Bun.randomUUIDv7(),
          fileKey: avatar.fileKey,
          isPublic: avatar.isPublic,
          mimeType: avatar.mimeType,
          fileName: avatar.fileName,
          fileSize: avatar.fileSize,
        },
      });

      avatarConnect = {
        avatar: {
          connect: { id: attachment.id },
        },
      };
    }

    const user = await tx.user.create({
      data: {
        id: Bun.randomUUIDv7(),
        ...rest,
        ...avatarConnect,
      },
    });

    await tx.tenantUser.create({
      data: {
        id: Bun.randomUUIDv7(),
        userId: user.id,
        tenantId,
      },
    });

    return user;
  });
};

export const updateUser = async (
  id: User["id"],
  data: UserUpdateInput,
  tenantId: string,
) => {
  const { avatar, ...rest } = data;

  return prisma.$transaction(async (tx) => {
    let avatarConnect;

    if (avatar) {
      const attachment = await tx.attachment.create({
        data: {
          id: Bun.randomUUIDv7(),
          fileKey: avatar.fileKey,
          isPublic: avatar.isPublic,
          mimeType: avatar.mimeType,
          fileName: avatar.fileName,
          fileSize: avatar.fileSize,
        },
      });

      avatarConnect = {
        avatar: {
          connect: { id: attachment.id },
        },
      };
    }
    const user = await tx.user.update({
      where: { id },
      data: { ...rest, ...avatarConnect },
    });

    const tenantUser = await tx.tenantUser.findFirst({
      where: { userId: id, tenantId, deletedAt: null },
    });

    if (!tenantUser) {
      throw new Error("User not found in this tenant");
    }

    return user;
  });
};

export const deleteUser = async (id: User["id"], tenantId: string) => {
  const now = new Date();

  return prisma.$transaction(async (tx) => {
    const tenantUser = await tx.tenantUser.findFirst({
      where: {
        userId: id,
        tenantId,
        deletedAt: null,
      },
    });

    if (!tenantUser) {
      throw new Error("User not found in this tenant");
    }

    await tx.tenantUserRole.updateMany({
      where: {
        tenantUserId: tenantUser.id,
        deletedAt: null,
      },
      data: {
        deletedAt: now,
      },
    });

    const deletedTenantUser = await tx.tenantUser.update({
      where: {
        id: tenantUser.id,
      },
      data: {
        deletedAt: now,
      },
    });

    return deletedTenantUser;
  });
};

export const createToken = (
  userId: User["id"],
  token: string,
  type: UserTokenType,
  expiresInSeconds: number,
) => {
  const expiresAt = new Date(Date.now() + expiresInSeconds * 1000);
  return prisma.userToken.create({ data: { userId, token, type, expiresAt } });
};

export const findToken = (token: string, type: UserTokenType) => {
  return prisma.userToken.findFirst({
    where: { token, type, expiresAt: { gt: new Date() } },
  });
};

export const deleteToken = (token: string) => {
  return prisma.userToken.deleteMany({ where: { token } });
};
