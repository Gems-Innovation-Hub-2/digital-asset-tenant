import { Elysia, type Context } from "elysia";
import { jwt as elysiaJWT } from "@elysiajs/jwt";
import { z } from "zod";
import { prisma } from "@digital-asset/database";

export interface JWTPayload {
  userId?: string;
  jti?: string;
  contextId?: string | null;
}

export interface JWTContext extends Context {
  jwt: {
    verify(token: string): Promise<false | JWTPayload>;
  };
  store: {
    userId?: string;
    jwtId?: string;
    contextId?: string | null;
  };
}

export interface JWTValidationConfig {
  requireContextId?: boolean;
}

const JWT_SECRET = Bun.env["JWT_SECRET"] ?? "";
const JWT_EXPIRATION = Bun.env["JWT_EXPIRATION"] ?? "";

export const jwtSchema = z.object({
  auth: z.jwt().catch(({ value }) => {
    if (!value) return "MISSING";
    return "INVALID";
  }),
});

export const validateJWT = (config: JWTValidationConfig = {}) => {
  return async (ctx: JWTContext) => {
    const { cookie, jwt: jwtService, store, status } = ctx;
    const { requireContextId = false } = config;

    const auth = cookie["auth"];

    if (!auth) {
      return status(401, { message: "Unauthorized: Missing token" });
    }

    if (typeof auth.value !== "string" || auth.value === "MISSING") {
      return status(401, { message: "Unauthorized: Missing token" });
    }

    if (auth.value === "INVALID") {
      return status(401, { message: "Unauthorized: Invalid token format" });
    }

    let payload: {
      userId: string;
      jti: string;
      contextId?: string | null;
    };

    try {
      const jwtPayload = await jwtService.verify(auth.value);

      if (
        !jwtPayload ||
        typeof jwtPayload.userId !== "string" ||
        typeof jwtPayload.jti !== "string"
      ) {
        return status(401, { message: "Unauthorized: Invalid token" });
      }

      payload = {
        userId: jwtPayload.userId,
        jti: jwtPayload.jti,
        contextId: jwtPayload.contextId ?? null,
      };
    } catch {
      return status(401, { message: "Unauthorized: Invalid token" });
    }

    if (requireContextId && !payload.contextId) {
      return status(403, {
        message: "Forbidden: Context required for this operation",
      });
    }

    const session = await prisma.userSession.findFirst({
      where: { jwtId: payload.jti, revokedAt: null },
      select: { id: true },
    });

    if (!session) {
      return status(401, {
        message: "Unauthorized: Session expired or revoked",
      });
    }

    store.userId = payload.userId;
    store.jwtId = payload.jti;
    store.contextId = payload.contextId ?? "";

    return;
  };
};

export const jwtPlugin = new Elysia({ name: "jwt-plugin" })
  .use(
    elysiaJWT({
      name: "jwt",
      secret: JWT_SECRET,
      exp: JWT_EXPIRATION,
    }),
  )
  .state("userId", "")
  .state("jwtId", "")
  .state("contextId", "");
