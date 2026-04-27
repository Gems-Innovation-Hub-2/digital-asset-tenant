import {
  prisma,
  SessionType,
  type User,
  type UserSession,
  type UserTokenType,
} from "@digital-asset/database";

export const findByEmail = (email: User["email"]) => {
  return prisma.tenantUser.findFirst({
    where: {
      user: {
        email: email,
      },
      deletedAt: null,
      status: { equals: "ACTIVE" },
    },
    select: {
      user: true,
      tenantId: true,
    },
  });
};

export const findById = (userId: User["id"]) => {
  return prisma.tenantUser.findFirst({
    where: {
      userId: userId,
    },
    select: {
      user: true,
    },
  });
};

export const changePassword = ({
  id,
  hashedPassword,
}: {
  id: User["id"];
  hashedPassword: string;
}) => {
  return prisma.user.update({
    where: { id },
    data: { password: hashedPassword },
  });
};

export const activateUser = (id: User["id"], hashedPassword: string) => {
  return prisma.user.update({
    where: { id },
    data: {
      password: hashedPassword,
      status: "ACTIVE",
    },
  });
};

export type CreateUserSessionData = {
  userId: User["id"];
  jwtId: string;
  ipAddress?: string;
  userAgent?: string;
  contextId: string;
  sessionType: SessionType;
};

export const createUserSession = (data: CreateUserSessionData) =>
  prisma.userSession.create({
    data: {
      userId: data.userId,
      jwtId: data.jwtId,
      ipAddress: data.ipAddress ?? null,
      userAgent: data.userAgent ?? null,
      sessionType: data.sessionType,
      contextId: data.contextId,
    },
  });

export const getSession = (jwtId: UserSession["jwtId"]) => {
  return prisma.userSession.findFirst({
    where: { jwtId, revokedAt: null },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          avatar: true,
          status: true,
        },
      },
    },
  });
};

export const removeSession = (jwtId: UserSession["jwtId"]) => {
  return prisma.userSession.update({
    where: { jwtId },
    data: { revokedAt: new Date() },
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
